export const STRIPE_PLANS = {
  starter: {
    name: "Starter",
    priceId: process.env.STRIPE_STARTER_PRICE_ID,
  },
  pro: {
    name: "Pro",
    priceId: process.env.STRIPE_PRO_PRICE_ID,
  },
  business: {
    name: "Business",
    priceId: process.env.STRIPE_BUSINESS_PRICE_ID,
  },
} as const;

export type PaidPlan = keyof typeof STRIPE_PLANS;

export function isPaidPlan(value: unknown): value is PaidPlan {
  return (
    typeof value === "string" &&
    Object.prototype.hasOwnProperty.call(STRIPE_PLANS, value)
  );
}

export function getStripePriceId(plan: PaidPlan): string {
  const priceId = STRIPE_PLANS[plan].priceId;

  if (!priceId) {
    throw new Error(`Missing Stripe Price ID for plan: ${plan}`);
  }

  return priceId;
}