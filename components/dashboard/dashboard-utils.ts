import { getPlan } from "@/lib/plans";
import type { Profile } from "./types";

export function capitalize(value: string) {
  if (!value) {
    return "";
  }

  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function getFirstName(
  fullName: string | null | undefined
) {
  const cleanedName = fullName?.trim();

  if (!cleanedName) {
    return "Creator";
  }

  return cleanedName.split(" ")[0];
}

export function getDashboardUsage(
  profile: Profile | null,
  monthlyPosts: number
) {
  const plan = getPlan(profile?.subscription_plan);

  const generationsUsed = Math.max(
    profile?.monthly_generations ?? 0,
    monthlyPosts
  );

  const remainingGenerations = Math.max(
    plan.generationLimit - generationsUsed,
    0
  );

  const usagePercentage =
    plan.generationLimit > 0
      ? Math.min(
          Math.round(
            (generationsUsed / plan.generationLimit) * 100
          ),
          100
        )
      : 0;

  return {
    planName: plan.id,
    generationLimit: plan.generationLimit,
    generationsUsed,
    remainingGenerations,
    usagePercentage,
  };
}