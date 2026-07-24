"use client";

import { useRouter } from "next/navigation";

type Insight = {
  title: string;
  description: string;
  actionLabel: string;
  href: string;
  icon: "sparkles" | "chart" | "brand";
};

type Props = {
  plan: string;
  monthlyUsage: number;
  monthlyLimit: number;
  hasBrand: boolean;
  savedPosts: number;
};

export default function AIInsights({
  plan,
  monthlyUsage,
  monthlyLimit,
  hasBrand,
  savedPosts,
}: Props) {
  const router = useRouter();

  const insights: Insight[] = [];

  if (!hasBrand) {
    insights.push({
      title: "Complete your brand profile",
      description:
        "Add your business, audience and tone so every AI generation is more accurate.",
      actionLabel: "Complete profile",
      href: "/setup-profile",
      icon: "brand",
    });
  }

  if (savedPosts === 0) {
    insights.push({
      title: "Create your first post",
      description:
        "You haven't saved any content yet. Generate your first AI post in seconds.",
      actionLabel: "Start creating",
      href: "/ai-writer",
      icon: "sparkles",
    });
  }

  if (monthlyUsage >= monthlyLimit * 0.8) {
    insights.push({
      title: "You're almost at your monthly limit",
      description: `You've used ${monthlyUsage} of ${monthlyLimit} generations this month.`,
      actionLabel: "Upgrade plan",
      href: "/pricing",
      icon: "chart",
    });
  }

  if (
    plan === "free" &&
    monthlyUsage < monthlyLimit * 0.8 &&
    insights.length < 3
  ) {
    insights.push({
      title: "Unlock more AI generations",
      description:
        "Upgrade your plan to generate more content and unlock premium features.",
      actionLabel: "View plans",
      href: "/pricing",
      icon: "chart",
    });
  }
  const fallbackInsights: Insight[] = [
    {
        title: "Create an Instagram post",
        description:
        "Share a new post to keep your Instagram audience engaged.",
        actionLabel: "Create post",
        href: "/ai-writer?platform=Instagram",
        icon: "sparkles",
    },
    {
        title: "Write a LinkedIn post",
        description:
        "Grow your professional audience with a fresh LinkedIn update.",
        actionLabel: "Create post",
        href: "/ai-writer?platform=LinkedIn",
        icon: "chart",
    },
    {
        title: "Write a blog article",
        description:
        "Generate a long-form article to improve SEO and website traffic.",
        actionLabel: "Start writing",
        href: "/ai-writer?platform=Blog",
        icon: "sparkles",
    },
    {
        title: "Create an email campaign",
        description:
        "Prepare a promotional email for your customers in seconds.",
        actionLabel: "Create email",
        href: "/ai-writer?platform=Email",
        icon: "sparkles",
    },
    ];

    for (const insight of fallbackInsights) {
    if (insights.length >= 3) break;
    insights.push(insight);
    }

  return (
    <section className="rounded-3xl border border-white/10 bg-[#121212] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-orange-400">
            <SparklesIcon />
            AI Insights
          </div>

          <h2 className="mt-2 text-xl font-semibold tracking-tight text-zinc-100">
            Recommended actions
          </h2>
        </div>

        <span className="hidden rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-500 sm:inline-flex">
          Personalized for you
        </span>
      </div>

      <div className="mt-5 grid gap-3 lg:grid-cols-3">
        {insights.slice(0, 3).map((insight, index) => (
          <article
            key={`${insight.title}-${index}`}
            className="group flex min-h-52 flex-col rounded-2xl border border-white/10 bg-black/20 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-500/30 hover:bg-black/30"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-orange-400">
              <InsightIcon type={insight.icon} />
            </div>

            <h3 className="mt-5 text-base font-semibold text-zinc-100">
              {insight.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              {insight.description}
            </p>

            <button
              type="button"
              onClick={() => router.push(insight.href)}
              className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-orange-400 transition hover:text-orange-300"
            >
              {insight.actionLabel}
              <ArrowIcon />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

function InsightIcon({ type }: { type: Insight["icon"] }) {
  if (type === "chart") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 19V9" />
        <path d="M10 19V5" />
        <path d="M16 19v-7" />
        <path d="M22 19V3" />
      </svg>
    );
  }

  if (type === "brand") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.12 2.12-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1 1.55V20h-3v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06-2.12-2.12.06-.06A1.7 1.7 0 0 0 7 15.4a1.7 1.7 0 0 0-1.55-1H5v-3h.09a1.7 1.7 0 0 0 1.55-1A1.7 1.7 0 0 0 6.3 8.5l-.06-.06 2.12-2.12.06.06a1.7 1.7 0 0 0 1.88.34 1.7 1.7 0 0 0 1-1.55V5h3v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.12 2.12-.06.06a1.7 1.7 0 0 0-.34 1.88 1.7 1.7 0 0 0 1.55 1H20v3h-.09a1.7 1.7 0 0 0-1.55 1Z" />
      </svg>
    );
  }

  return <SparklesIcon />;
}

function SparklesIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3l1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2L12 3Z" />
      <path d="M18.5 14l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}