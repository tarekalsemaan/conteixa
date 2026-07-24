"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

import AIWriterHeader from "@/components/ai-writer/AIWriterHeader";
import BrandSummary from "@/components/ai-writer/BrandSummary";
import ContentForm from "@/components/ai-writer/ContentForm";
import GeneratedResult from "@/components/ai-writer/GeneratedResult";
import LoadingState from "@/components/ai-writer/LoadingState";

import type {
  ApiError,
  GeneratedContent,
  Profile,
} from "@/components/ai-writer/types";

export default function AIWriterPage() {
  const router = useRouter();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [isProfileLoading, setIsProfileLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);

  const [platform, setPlatform] = useState("Instagram");
  const [tone, setTone] = useState("");
  const [audience, setAudience] = useState("");
  const [goal, setGoal] = useState("");

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [result, setResult] = useState<GeneratedContent | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    void loadProfile();
  }, []);

  async function loadProfile() {
    setIsProfileLoading(true);
    setError("");

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        router.replace("/login");
        return;
      }

      const { data, error: profileError } = await supabase
        .from("profiles")
        .select(
          `
            id,
            full_name,
            business_name,
            industry,
            brand_tone,
            country,
            city,
            website
          `
        )
        .eq("id", user.id)
        .single();

      if (profileError) {
        console.error("Error loading profile:", profileError);
        setError("Unable to load your business profile.");
        return;
      }

      setProfile(data);
      setTone(data.brand_tone?.trim() || "Professional");
    } catch (caughtError) {
      console.error("Unexpected profile loading error:", caughtError);
      setError("Unable to load your business profile.");
    } finally {
      setIsProfileLoading(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccessMessage("");
    setResult(null);
    setCopied(false);

    if (!profile) {
      setError("Your business profile could not be loaded.");
      return;
    }

    const businessName = profile.business_name?.trim() || "";
    const industry = profile.industry?.trim() || "";
    const selectedPlatform = platform.trim();
    const selectedTone = tone.trim();
    const selectedAudience = audience.trim();
    const campaignGoal = goal.trim();

    if (!businessName || !industry) {
      setError(
        "Please complete your business name and industry in your profile."
      );
      return;
    }

    if (
      !selectedPlatform ||
      !selectedTone ||
      !selectedAudience ||
      !campaignGoal
    ) {
      setError("Please complete all campaign fields.");
      return;
    }

    setIsGenerating(true);

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        router.replace("/login");
        return;
      }

      const response = await fetch("/api/generate-content", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          businessName,
          industry,
          platform: selectedPlatform,
          tone: selectedTone,
          audience: selectedAudience,
          goal: campaignGoal,
          country: profile.country,
          city: profile.city,
          website: profile.website,
        }),
      });

      const data = (await response.json()) as GeneratedContent & ApiError;

      if (!response.ok) {
        throw new Error(data.error || "Unable to generate content.");
      }

      if (
        typeof data.post !== "string" ||
        typeof data.caption !== "string" ||
        !Array.isArray(data.hashtags)
      ) {
        throw new Error("The AI returned an invalid response.");
      }

      const originalPrompt = [
        `Industry: ${industry}`,
        `Audience: ${selectedAudience}`,
        `Goal: ${campaignGoal}`,
      ].join("\n");

      const completeCaption = `${data.post}\n\n${data.caption}`.trim();

      const { error: saveError } = await supabase.from("posts").insert({
        user_id: user.id,
        business_name: businessName,
        platform: selectedPlatform,
        tone: selectedTone,
        prompt: originalPrompt,
        caption: completeCaption,
        hashtags: data.hashtags.join(" "),
      });

      if (saveError) {
        console.error("Error saving generated post:", saveError);

        throw new Error(
          `The content was generated, but it could not be saved: ${saveError.message}`
        );
      }

      setResult({
        post: data.post,
        caption: data.caption,
        hashtags: data.hashtags,
      });

      setSuccessMessage("Your content was generated and saved.");
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Unable to generate content."
      );
    } finally {
      setIsGenerating(false);
    }
  }

  async function copyContent() {
    if (!result) {
      return;
    }

    const content = [
      result.post,
      result.caption,
      result.hashtags.join(" "),
    ]
      .filter(Boolean)
      .join("\n\n");

    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setError("Unable to copy the generated content.");
    }
  }

  if (isProfileLoading) {
    return <LoadingState />;
  }

  return (
    <main className="min-h-screen bg-[#090909] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <AIWriterHeader />

        {profile && <BrandSummary profile={profile} />}

        <ContentForm
          platform={platform}
          tone={tone}
          audience={audience}
          goal={goal}
          error={error}
          successMessage={successMessage}
          isGenerating={isGenerating}
          onPlatformChange={setPlatform}
          onToneChange={setTone}
          onAudienceChange={setAudience}
          onGoalChange={setGoal}
          onSubmit={handleSubmit}
        />

        <GeneratedResult
          result={result}
          copied={copied}
          onCopy={copyContent}
        />
      </div>
    </main>
  );
}