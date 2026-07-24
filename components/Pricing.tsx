import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    description: "Explore Conteixa and create your first campaigns.",
    button: "Start Free",
    href: "/signup",
    featured: false,
    features: [
      "5 AI content generations per month",
      "Caption and hashtag generation",
      "Saved business profile",
      "Content history",
    ],
  },
  {
    name: "Starter",
    price: "$15",
    period: "/month",
    description: "For small businesses publishing consistently.",
    button: "Choose Starter",
    href: "/signup",
    featured: false,
    features: [
      "30 AI content generations per month",
      "Everything in Free",
      "Priority content generation",
      "Extended content history",
    ],
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For growing brands and active content creators.",
    button: "Choose Pro",
    href: "/signup",
    featured: true,
    features: [
      "100 AI content generations per month",
      "Everything in Starter",
      "Advanced brand personalization",
      "AI image generation (Coming Soon)",
      "Content calendar (Coming Soon)",
    ],
  },
  {
    name: "Business",
    price: "$69",
    period: "/month",
    description: "For agencies and marketing teams.",
    button: "Choose Business",
    href: "/signup",
    featured: false,
    features: [
      "300 AI content generations per month",
      "Everything in Pro",
      "Advanced analytics",
      "Multi-brand support",
      "Priority support",
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="scroll-mt-20 border-t border-white/10 bg-[#090909] px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-400">
            Pricing
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Simple pricing
            <span className="block text-orange-400">
              that grows with your business
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-zinc-400">
            Start free and upgrade whenever you need more AI content and
            advanced tools.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-3xl border p-7 transition-all duration-300 ${
                plan.featured
                  ? "border-orange-500/50 bg-[#17120f] shadow-[0_20px_60px_rgba(249,115,22,0.12)]"
                  : "border-white/10 bg-[#141414] hover:-translate-y-1 hover:border-orange-500/30 hover:shadow-[0_18px_45px_rgba(249,115,22,0.08)]"
              }`}
            >
              {plan.featured && (
                <span className="absolute right-5 top-5 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-black">
                  Most Popular
                </span>
              )}

              <div>
                <h3 className="text-xl font-semibold text-white">
                  {plan.name}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-6 text-zinc-400">
                  {plan.description}
                </p>
              </div>

              <div className="mt-8 flex items-end gap-1">
                <span className="text-5xl font-bold tracking-tight text-white">
                  {plan.price}
                </span>

                <span className="mb-2 text-zinc-500">
                  {plan.period}
                </span>
              </div>

              <div className="mt-4">
                <p className="text-3xl font-bold text-orange-400">
                  {plan.name === "Free"
                    ? "5"
                    : plan.name === "Starter"
                    ? "30"
                    : plan.name === "Pro"
                    ? "100"
                    : "300"}
                </p>

                <p className="text-sm text-zinc-500">
                  AI content requests per month
                </p>
              </div>

              <div className="my-8 h-px bg-white/10" />

              <ul className="flex-1 space-y-4">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm leading-6 text-zinc-300"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-green-500/20 bg-green-500/10 text-xs text-green-400">
                      ✓
                    </span>

                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`mt-10 inline-flex h-12 w-full items-center justify-center rounded-2xl text-sm font-semibold transition ${
                  plan.featured
                    ? "bg-orange-500 text-black hover:bg-orange-400"
                    : "border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-orange-500/30 hover:bg-orange-500/10 hover:text-orange-400"
                }`}
              >
                {plan.button}
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-zinc-500">
          All plans include secure authentication, your saved business profile,
          content history, and access to the Conteixa AI workspace.
        </p>
      </div>
    </section>
  );
}