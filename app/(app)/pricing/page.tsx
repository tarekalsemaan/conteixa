import Link from "next/link";
import { redirect } from "next/navigation";

import { SubscribeButton } from "@/components/billing/subscribe-button";
import {
  PLAN_ORDER,
  PLANS,
  formatMonthlyPrice,
  getPlan,
} from "@/lib/plans";
import { isPaidPlan } from "@/lib/stripe-plans";
import { createClient } from "@/lib/supabase/server";

export default async function PricingPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect("/login");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("subscription_plan")
    .eq("id", user.id)
    .single();

  if (profileError || !profile) {
    redirect("/onboarding");
  }

  const currentPlan = getPlan(profile.subscription_plan);

  return (
    <main className="min-h-screen bg-[#090909] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl border border-white/10 bg-[#121212] px-6 py-4 text-center sm:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-400">
            Pricing
          </p>

          <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-3xl">
            Simple pricing that grows with your business
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
            Start free and upgrade when you need more AI content and advanced
            tools.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PLAN_ORDER.map((id) => {
            const plan = PLANS[id];
            const isCurrentPlan = plan.id === currentPlan.id;
            const isFreePlan = plan.id === "free";
            const paidPlan = isPaidPlan(plan.id) ? plan.id : null;

            return (
              <section
                key={plan.id}
                className={`relative flex h-full flex-col rounded-3xl border bg-[#141414] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(249,115,22,0.10)] ${
                  plan.highlighted
                    ? "border-orange-500/50 shadow-[0_0_0_1px_rgba(249,115,22,0.14)]"
                    : "border-white/10 hover:border-orange-500/30"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-orange-500/30 bg-orange-500 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-black">
                    Most Popular
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-xl font-semibold text-white">
                      {plan.name}
                    </h2>

                    {isCurrentPlan && (
                      <span className="rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-400">
                        Current
                      </span>
                    )}
                  </div>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-zinc-400">
                    {plan.description}
                  </p>
                </div>

                <div className="mt-7 flex items-end gap-2">
                  <span className="text-4xl font-semibold tracking-tight text-white">
                    {formatMonthlyPrice(plan.monthlyPrice)}
                  </span>

                  <span className="pb-1 text-sm font-medium text-zinc-500">
                    / month
                  </span>
                </div>

                <div className="mt-6 rounded-2xl border border-orange-500/15 bg-orange-500/[0.07] p-4">
                  <p className="text-2xl font-semibold text-orange-400">
                    {plan.generationLimit.toLocaleString()}
                  </p>

                  <p className="mt-1 text-sm text-zinc-400">
                    AI content requests per month
                  </p>
                </div>

                <ul className="mt-7 flex-1 space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm leading-6 text-zinc-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-500/10 text-xs font-bold text-orange-400"
                      >
                        ✓
                      </span>

                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  {isCurrentPlan ? (
                    <button
                      type="button"
                      disabled
                      className="w-full cursor-not-allowed rounded-xl border border-white/10 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-zinc-500"
                    >
                      Current Plan
                    </button>
                  ) : paidPlan ? (
                    <SubscribeButton
                      plan={paidPlan}
                      className={
                        plan.highlighted
                          ? "w-full rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-orange-400"
                          : "w-full rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:border-orange-500/40 hover:bg-orange-500/10 hover:text-orange-400"
                      }
                    >
                      Choose {plan.name}
                    </SubscribeButton>
                  ) : isFreePlan ? (
                    <button
                      type="button"
                      disabled
                      title="Subscription downgrades will be available through the billing portal."
                      className="w-full cursor-not-allowed rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-zinc-600"
                    >
                      Free Plan
                    </button>
                  ) : null}
                </div>
              </section>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#141414] px-5 py-3 text-sm font-semibold text-zinc-300 transition hover:border-orange-500/40 hover:text-orange-400"
          >
            <span aria-hidden="true">←</span>
            Back to Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}