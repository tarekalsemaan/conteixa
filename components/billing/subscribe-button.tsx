"use client";

import { useState, type ReactNode } from "react";

import type { PaidPlan } from "@/lib/stripe-plans";

type SubscribeButtonProps = {
  plan: PaidPlan;
  children?: ReactNode;
  className?: string;
};

type CheckoutResponse = {
  url?: string;
  error?: string;
};

export function SubscribeButton({
  plan,
  children,
  className = "",
}: SubscribeButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubscribe() {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ plan }),
      });

      const responseText = await response.text();

      let data: CheckoutResponse;

      try {
        data = JSON.parse(responseText) as CheckoutResponse;
      } catch {
        console.error("Non-JSON checkout response:", responseText);

        throw new Error(
          `Checkout API returned ${response.status} ${response.statusText}. Check the terminal.`,
        );
      }

      if (!response.ok) {
        throw new Error(data.error ?? "Unable to start checkout.");
      }

      if (!data.url) {
        throw new Error("Stripe Checkout URL was not returned.");
      }

      window.location.assign(data.url);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={handleSubscribe}
        disabled={isLoading}
        className={`w-full font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      >
        {isLoading ? "Opening checkout..." : children ?? `Choose ${plan}`}
      </button>

      {error && (
        <p className="mt-2 text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}