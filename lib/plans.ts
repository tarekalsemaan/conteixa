export type PlanId = "free" | "starter" | "pro" | "business";

export type Plan = {
  id: PlanId;
  name: string;
  description: string;
  monthlyPrice: number;
  generationLimit: number;
  stripePriceId: string | null;
  highlighted: boolean;
  features: string[];
};

type PlanConfig = Omit<Plan, "features"> & {
  extraFeatures: string[];
};

function createPlan(config: PlanConfig): Plan {
  return {
    id: config.id,
    name: config.name,
    description: config.description,
    monthlyPrice: config.monthlyPrice,
    generationLimit: config.generationLimit,
    stripePriceId: config.stripePriceId,
    highlighted: config.highlighted,
    features: [
      `${config.generationLimit} AI content generations per month`,
      ...config.extraFeatures,
    ],
  };
}

export const PLANS: Record<PlanId, Plan> = {
  free: createPlan({
    id: "free",
    name: "Free",
    description: "Explore Conteixa and create your first campaigns.",
    monthlyPrice: 0,
    generationLimit: 5,
    stripePriceId: null,
    highlighted: false,
    extraFeatures: [
      "Caption and hashtag generation",
      "Saved business profile",
      "Content history",
    ],
  }),

  starter: createPlan({
    id: "starter",
    name: "Starter",
    description: "For small businesses publishing consistently.",
    monthlyPrice: 15,
    generationLimit: 30,
    stripePriceId:
      process.env.STRIPE_STARTER_PRICE_ID || null,
    highlighted: false,
    extraFeatures: [
      "Everything in Free",
      "Priority content generation",
      "Extended content history",
    ],
  }),

  pro: createPlan({
    id: "pro",
    name: "Pro",
    description: "For growing brands and active content creators.",
    monthlyPrice: 29,
    generationLimit: 100,
    stripePriceId:
      process.env.STRIPE_PRO_PRICE_ID || null,
    highlighted: true,
    extraFeatures: [
      "Everything in Starter",
      "Advanced brand personalization",
      "AI image generation",
      "Content calendar",
    ],
  }),

  business: createPlan({
    id: "business",
    name: "Business",
    description: "For agencies and marketing teams.",
    monthlyPrice: 69,
    generationLimit: 300,
    stripePriceId:
      process.env.STRIPE_BUSINESS_PRICE_ID || null,
    highlighted: false,
    extraFeatures: [
      "Everything in Pro",
      "Advanced analytics",
      "Multi-brand support",
      "Priority support",
    ],
  }),
};

export const PLAN_ORDER: PlanId[] = [
  "free",
  "starter",
  "pro",
  "business",
];

export function isPlanId(value: string): value is PlanId {
  return value in PLANS;
}

export function getPlan(
  value: string | null | undefined
): Plan {
  const normalizedValue =
    value?.toLowerCase().trim() || "free";

  if (isPlanId(normalizedValue)) {
    return PLANS[normalizedValue];
  }

  return PLANS.free;
}

export function getPlanLimit(
  value: string | null | undefined
): number {
  return getPlan(value).generationLimit;
}

export function formatMonthlyPrice(
  price: number
): string {
  return price === 0 ? "$0" : `$${price}`;
}