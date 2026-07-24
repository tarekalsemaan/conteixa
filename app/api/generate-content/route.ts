import "server-only";

import OpenAI from "openai";
import { NextResponse } from "next/server";

import { getPlanLimit } from "@/lib/plans";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const GENERATION_COST = 1;

type GenerateRequest = {
  businessName?: unknown;
  industry?: unknown;
  platform?: unknown;
  tone?: unknown;
  audience?: unknown;
  goal?: unknown;
};

type ValidatedRequest = {
  businessName: string;
  industry: string;
  platform: string;
  tone: string;
  audience: string;
  goal: string;
};

type GeneratedContent = {
  post: string;
  caption: string;
  hashtags: string[];
};

type UsageReservation = {
  allowed: boolean;
  used: number;
  remaining: number;
  usage_period_start: string;
};

class RequestValidationError extends Error {}

const limits = {
  businessName: { min: 2, max: 100 },
  industry: { min: 2, max: 50 },
  platform: { min: 1, max: 30 },
  tone: { min: 2, max: 30 },
  audience: { min: 3, max: 200 },
  goal: { min: 3, max: 300 },
} as const;

function validateText(
  value: unknown,
  fieldName: string,
  minLength: number,
  maxLength: number
): string {
  if (typeof value !== "string") {
    throw new RequestValidationError(`${fieldName} is required.`);
  }

  const cleanedValue = value.trim();

  if (cleanedValue.length < minLength) {
    throw new RequestValidationError(
      `${fieldName} must contain at least ${minLength} characters.`
    );
  }

  if (cleanedValue.length > maxLength) {
    throw new RequestValidationError(
      `${fieldName} cannot exceed ${maxLength} characters.`
    );
  }

  return cleanedValue;
}

function validateRequest(body: GenerateRequest): ValidatedRequest {
  return {
    businessName: validateText(
      body.businessName,
      "Business name",
      limits.businessName.min,
      limits.businessName.max
    ),

    industry: validateText(
      body.industry,
      "Industry",
      limits.industry.min,
      limits.industry.max
    ),

    platform: validateText(
      body.platform,
      "Platform",
      limits.platform.min,
      limits.platform.max
    ),

    tone: validateText(
      body.tone,
      "Tone",
      limits.tone.min,
      limits.tone.max
    ),

    audience: validateText(
      body.audience,
      "Target audience",
      limits.audience.min,
      limits.audience.max
    ),

    goal: validateText(
      body.goal,
      "Campaign goal",
      limits.goal.min,
      limits.goal.max
    ),
  };
}

function validateGeneratedContent(value: unknown): GeneratedContent {
  if (
    typeof value !== "object" ||
    value === null ||
    Array.isArray(value)
  ) {
    throw new Error("The AI returned an invalid response object.");
  }

  const result = value as Record<string, unknown>;

  if (
    typeof result.post !== "string" ||
    typeof result.caption !== "string" ||
    !Array.isArray(result.hashtags) ||
    !result.hashtags.every((tag) => typeof tag === "string")
  ) {
    throw new Error("The AI returned an invalid response structure.");
  }

  const post = result.post.trim();
  const caption = result.caption.trim();

  const hashtags = result.hashtags
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, 5);

  if (!post || !caption || hashtags.length !== 5) {
    throw new Error("The AI returned incomplete content.");
  }

  return {
    post,
    caption,
    hashtags,
  };
}

async function refundUsage(userId: string): Promise<void> {
  const { error } = await supabaseAdmin.rpc("refund_ai_usage", {
    p_user_id: userId,
    p_cost: GENERATION_COST,
  });

  if (error) {
    console.error("Failed to refund AI usage:", {
      userId,
      error: error.message,
    });
  }
}

export async function POST(request: Request) {
  const startedAt = Date.now();

  let authenticatedUserId: string | null = null;
  let usageReserved = false;

  try {
    if (!process.env.OPENAI_API_KEY) {
      console.error("OPENAI_API_KEY is missing.");

      return NextResponse.json(
        {
          error: "The AI service is not configured.",
          code: "AI_NOT_CONFIGURED",
        },
        { status: 500 }
      );
    }

    /*
     * 1. Authenticate from the secure Supabase cookie.
     * Never accept a user ID from the browser.
     */
    const supabase = await createClient();

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json(
        {
          error: "You must be signed in to generate content.",
          code: "UNAUTHENTICATED",
        },
        { status: 401 }
      );
    }

    authenticatedUserId = user.id;

    /*
     * 2. Validate the request before reserving usage.
     * Invalid form data must not consume a generation.
     */
    let rawBody: unknown;

    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        {
          error: "The request body must contain valid JSON.",
          code: "INVALID_JSON",
        },
        { status: 400 }
      );
    }

    if (
      typeof rawBody !== "object" ||
      rawBody === null ||
      Array.isArray(rawBody)
    ) {
      return NextResponse.json(
        {
          error: "The request body is invalid.",
          code: "INVALID_REQUEST",
        },
        { status: 400 }
      );
    }

    const input = validateRequest(rawBody as GenerateRequest);

    /*
     * 3. Read the plan from the database.
     * The browser is never trusted to provide the plan.
     */
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("subscription_plan")
      .eq("id", user.id)
      .single();

    if (profileError || !profile) {
      console.error("Profile lookup failed:", profileError);

      return NextResponse.json(
        {
          error: "Your account profile could not be loaded.",
          code: "PROFILE_NOT_FOUND",
        },
        { status: 500 }
      );
    }

    const subscriptionPlan =
      typeof profile.subscription_plan === "string"
        ? profile.subscription_plan
        : "free";

    const monthlyLimit = getPlanLimit(subscriptionPlan);

    /*
     * 4. Atomically reserve usage before calling OpenAI.
     * Parallel requests cannot exceed the limit.
     */
    const { data: reservationRows, error: reservationError } =
      await supabaseAdmin.rpc("reserve_ai_usage", {
        p_user_id: user.id,
        p_limit: monthlyLimit,
        p_cost: GENERATION_COST,
      });

    if (reservationError) {
      console.error("Usage reservation failed:", reservationError);

      return NextResponse.json(
        {
          error: "We could not verify your available usage.",
          code: "USAGE_CHECK_FAILED",
        },
        { status: 500 }
      );
    }

    const reservation = Array.isArray(reservationRows)
      ? (reservationRows[0] as UsageReservation | undefined)
      : undefined;

    if (!reservation) {
      return NextResponse.json(
        {
          error: "We could not verify your available usage.",
          code: "USAGE_CHECK_FAILED",
        },
        { status: 500 }
      );
    }

    if (!reservation.allowed) {
      return NextResponse.json(
        {
          error:
            "You have reached your monthly AI generation limit.",
          code: "MONTHLY_LIMIT_REACHED",
          usage: {
            used: reservation.used,
            remaining: 0,
            limit: monthlyLimit,
          },
        },
        { status: 403 }
      );
    }

    usageReserved = true;

    /*
     * 5. OpenAI is called only after authorization and usage reservation.
     */
    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      temperature: 0.8,
      max_completion_tokens: 450,

      response_format: {
        type: "json_object",
      },

      messages: [
        {
          role: "system",
          content: `
You are an expert social media marketing manager.

Create polished, persuasive, platform-appropriate marketing content.

Return only valid JSON using this exact structure:

{
  "post": "string",
  "caption": "string",
  "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4", "#tag5"]
}

Rules:

- The post must be appropriate for the selected platform.
- The post should be approximately 80 to 150 words.
- The caption should be approximately 20 to 50 words.
- Include exactly five useful hashtags.
- Every hashtag must begin with #.
- Include a clear call to action.
- Do not invent prices, addresses, discounts, awards, guarantees, or statistics.
- Do not mention that the content was generated by AI.
- Match the requested tone.
          `.trim(),
        },
        {
          role: "user",
          content: `
Business name: ${input.businessName}
Industry: ${input.industry}
Platform: ${input.platform}
Tone: ${input.tone}
Target audience: ${input.audience}
Campaign goal: ${input.goal}
          `.trim(),
        },
      ],
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      throw new Error("The AI returned an empty response.");
    }

    let parsedContent: unknown;

    try {
      parsedContent = JSON.parse(content);
    } catch {
      throw new Error("The AI returned malformed JSON.");
    }

    const generatedContent =
      validateGeneratedContent(parsedContent);

    /*
     * The call succeeded, so the reservation becomes permanent.
     */
    usageReserved = false;

    console.info({
      event: "content_generated",
      userId: user.id,
      plan: subscriptionPlan,
      businessName: input.businessName,
      platform: input.platform,
      generationCost: GENERATION_COST,
      monthlyUsed: reservation.used,
      monthlyRemaining: reservation.remaining,
      promptTokens: completion.usage?.prompt_tokens ?? 0,
      completionTokens:
        completion.usage?.completion_tokens ?? 0,
      totalTokens: completion.usage?.total_tokens ?? 0,
      durationMs: Date.now() - startedAt,
    });

    return NextResponse.json({
      ...generatedContent,

      usage: {
        used: reservation.used,
        remaining: reservation.remaining,
        limit: monthlyLimit,
      },
    });
  } catch (error) {
    /*
     * Refund usage when OpenAI or output validation fails.
     */
    if (usageReserved && authenticatedUserId) {
      await refundUsage(authenticatedUserId);
    }

    console.error("Generate content error:", error);

    if (error instanceof RequestValidationError) {
      return NextResponse.json(
        {
          error: error.message,
          code: "VALIDATION_ERROR",
        },
        { status: 400 }
      );
    }

    if (error instanceof OpenAI.APIError) {
      if (error.status === 429) {
        return NextResponse.json(
          {
            error:
              "The AI service is receiving too many requests. Please wait and try again.",
            code: "AI_RATE_LIMITED",
          },
          { status: 429 }
        );
      }

      console.error("OpenAI API error:", {
        status: error.status,
        name: error.name,
        message: error.message
        
      });

      return NextResponse.json(
        {
          error:
            "The AI service is temporarily unavailable. Please try again.",
          code: "AI_SERVICE_ERROR",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        error:
          "The AI service is temporarily unavailable. Please try again.",
        code: "GENERATION_FAILED",
      },
      { status: 500 }
    );
  }
}