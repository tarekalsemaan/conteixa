import { NextResponse } from "next/server";
import Stripe from "stripe";

import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

type SupportedPlan = "free" | "starter" | "pro" | "business";

function getPlanFromPriceId(priceId: string | null): SupportedPlan {
  if (!priceId) {
    return "free";
  }

  if (priceId === process.env.STRIPE_STARTER_PRICE_ID) {
    return "starter";
  }

  if (priceId === process.env.STRIPE_PRO_PRICE_ID) {
    return "pro";
  }

  if (priceId === process.env.STRIPE_BUSINESS_PRICE_ID) {
    return "business";
  }

  return "free";
}

async function updateProfileFromSubscription(
  subscription: Stripe.Subscription
) {
  const customerId =
    typeof subscription.customer === "string"
      ? subscription.customer
      : subscription.customer.id;

  const userId = subscription.metadata.userId;

  const priceId = subscription.items.data[0]?.price.id ?? null;
  const plan = getPlanFromPriceId(priceId);

  const currentPeriodEnd =
    subscription.items.data[0]?.current_period_end ?? null;

  let query = supabaseAdmin
    .from("profiles")
    .update({
      subscription_plan: plan,
      subscription_status: subscription.status,
      stripe_customer_id: customerId,
      stripe_subscription_id: subscription.id,
      stripe_price_id: priceId,
      current_period_end: currentPeriodEnd
        ? new Date(currentPeriodEnd * 1000).toISOString()
        : null,
      cancel_at_period_end: subscription.cancel_at_period_end,
      updated_at: new Date().toISOString(),
    });

  query = userId
    ? query.eq("id", userId)
    : query.eq("stripe_customer_id", customerId);

  const { data: updatedProfiles, error } = await query.select(
    "id, subscription_plan, stripe_price_id"
  );

  if (error) {
    throw new Error(
      `Failed to update profile for customer ${customerId}: ${error.message}`
    );
  }

  if (!updatedProfiles || updatedProfiles.length === 0) {
    throw new Error(
      `No profile matched Stripe customer ${customerId} or user ${
        userId ?? "unknown"
      }.`
    );
  }

  console.log("Stripe subscription synchronized:", updatedProfiles[0]);
}

async function handleCheckoutCompleted(
  session: Stripe.Checkout.Session
) {
  const customerId =
    typeof session.customer === "string"
      ? session.customer
      : session.customer?.id;

  const subscriptionId =
    typeof session.subscription === "string"
      ? session.subscription
      : session.subscription?.id;

  const userId = session.metadata?.userId;

  if (!customerId) {
    throw new Error("Checkout session does not contain a Stripe customer ID.");
  }

  if (!userId) {
    throw new Error("Checkout session metadata does not contain userId.");
  }

  const { error } = await supabaseAdmin
    .from("profiles")
    .update({
      stripe_customer_id: customerId,
      stripe_subscription_id: subscriptionId ?? null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);

  if (error) {
    throw new Error(
      `Failed to connect Stripe customer to profile: ${error.message}`
    );
  }

  if (subscriptionId) {
    const subscription =
      await stripe.subscriptions.retrieve(subscriptionId);

    await updateProfileFromSubscription(subscription);
  }
}

export async function POST(request: Request) {
  if (!webhookSecret) {
    console.error("Missing STRIPE_WEBHOOK_SECRET");

    return NextResponse.json(
      { error: "Webhook secret is not configured." },
      { status: 500 }
    );
  }

  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Missing Stripe signature." },
      { status: 400 }
    );
  }

  const body = await request.text();

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      webhookSecret
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown webhook error";

    console.error("Stripe webhook signature verification failed:", message);

    return NextResponse.json(
      { error: `Webhook signature verification failed: ${message}` },
      { status: 400 }
    );
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        await handleCheckoutCompleted(session);
        break;
      }

      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        await updateProfileFromSubscription(subscription);
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;

        const customerId =
          typeof subscription.customer === "string"
            ? subscription.customer
            : subscription.customer.id;

        const { error } = await supabaseAdmin
          .from("profiles")
          .update({
            subscription_plan: "free",
            subscription_status: subscription.status,
            stripe_subscription_id: null,
            stripe_price_id: null,
            current_period_end: null,
            cancel_at_period_end: false,
            updated_at: new Date().toISOString(),
          })
          .eq("stripe_customer_id", customerId);

        if (error) {
          throw new Error(
            `Failed to cancel subscription in Supabase: ${error.message}`
          );
        }

        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;

        const customerId =
          typeof invoice.customer === "string"
            ? invoice.customer
            : invoice.customer?.id;

        if (customerId) {
          const { error } = await supabaseAdmin
            .from("profiles")
            .update({
              subscription_status: "past_due",
              updated_at: new Date().toISOString(),
            })
            .eq("stripe_customer_id", customerId);

          if (error) {
            throw new Error(
              `Failed to record failed payment: ${error.message}`
            );
          }
        }

        break;
      }

      default:
        console.log(`Unhandled Stripe event: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown processing error";

    console.error(`Failed to process ${event.type}:`, message);

    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}