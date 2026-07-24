import { NextResponse, type NextRequest } from "next/server";

import { createClient } from "@/lib/supabase/server";
import { stripe } from "@/lib/stripe";
import {
  getStripePriceId,
  isPaidPlan,
} from "@/lib/stripe-plans";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json(
        { error: "You must be logged in to subscribe." },
        { status: 401 },
      );
    }

    const body: unknown = await request.json();

    const plan =
      typeof body === "object" &&
      body !== null &&
      "plan" in body
        ? (body as { plan?: unknown }).plan
        : null;

    if (!isPaidPlan(plan)) {
      return NextResponse.json(
        { error: "Invalid subscription plan." },
        { status: 400 },
      );
    }

    const newPriceId = getStripePriceId(plan);

    const appUrl =
      process.env.NEXT_PUBLIC_APP_URL ??
      request.nextUrl.origin;

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select(`
        subscription_plan,
        subscription_status,
        stripe_customer_id,
        stripe_subscription_id,
        stripe_price_id
      `)
      .eq("id", user.id)
      .single();

    if (profileError || !profile) {
      return NextResponse.json(
        { error: "Your billing profile could not be found." },
        { status: 404 },
      );
    }

    /*
     * Existing paid customer:
     * change the price on the current Stripe subscription.
     */
    if (
      profile.stripe_subscription_id &&
      profile.subscription_status !== "canceled"
    ) {
      const subscription = await stripe.subscriptions.retrieve(
        profile.stripe_subscription_id,
      );

      const subscriptionItem = subscription.items.data[0];

      if (!subscriptionItem) {
        return NextResponse.json(
          { error: "The Stripe subscription has no subscription item." },
          { status: 400 },
        );
      }

      if (subscriptionItem.price.id === newPriceId) {
        return NextResponse.json(
          { error: `${plan} is already your current plan.` },
          { status: 400 },
        );
      }

      await stripe.subscriptions.update(subscription.id, {
        items: [
          {
            id: subscriptionItem.id,
            price: newPriceId,
            quantity: 1,
          },
        ],

        /*
         * Stripe calculates the unused portion of the old plan
         * and the remaining portion of the new plan.
         */
        proration_behavior: "create_prorations",

        metadata: {
          userId: user.id,
          plan,
        },
      });

      return NextResponse.json({
        url: `${appUrl}/pricing?subscription=updated`,
      });
    }

    /*
     * Free customer:
     * create the first Stripe subscription through Checkout.
     */
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",

      customer: profile.stripe_customer_id ?? undefined,
      customer_email: profile.stripe_customer_id
        ? undefined
        : user.email ?? undefined,

      line_items: [
        {
          price: newPriceId,
          quantity: 1,
        },
      ],

      metadata: {
        userId: user.id,
        plan,
      },

      subscription_data: {
        metadata: {
          userId: user.id,
          plan,
        },
      },

      success_url: `${appUrl}/dashboard?checkout=success`,
      cancel_url: `${appUrl}/pricing?checkout=cancelled`,
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Stripe did not return a checkout URL." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      url: session.url,
    });
  } catch (error) {
    console.error("Stripe checkout or subscription update error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to update your subscription.",
      },
      { status: 500 },
    );
  }
}