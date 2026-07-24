type StatsGridProps = {
  totalPosts: number;
  monthlyPosts: number;
  generationsUsed: number;
  remainingGenerations: number;
  generationLimit: number;
  usagePercentage: number;
  planName: string;
};

export default function StatsGrid({
  totalPosts,
  monthlyPosts,
  generationsUsed,
  remainingGenerations,
  generationLimit,
  usagePercentage,
  planName,
}: StatsGridProps) {
  const safePercentage = Math.min(Math.max(usagePercentage, 0), 100);

  const cardStyle =
    "rounded-3xl border border-white/10 bg-[#141414] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-[0_20px_60px_rgba(249,115,22,0.15)]";

  return (
    <section className="mt-6 grid gap-5 md:grid-cols-3">
      {/* Library */}
      <article className={cardStyle}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
              Content Library
            </p>

            <p className="mt-4 text-4xl font-bold text-white">
              {totalPosts}
            </p>

            <p className="mt-2 text-sm text-zinc-500">
              {monthlyPosts} created this month
            </p>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-orange-400">
            <DocumentIcon />
          </div>
        </div>
      </article>

      {/* Plan */}
      <article className={cardStyle}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
              Current Plan
            </p>

            <p className="mt-4 text-4xl font-bold text-white">
              {planName}
            </p>

            <p className="mt-2 text-sm text-zinc-500">
              {generationLimit} generations / month
            </p>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-orange-400">
            <PlanIcon />
          </div>
        </div>
      </article>

      {/* Usage */}
      <article className={cardStyle}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
              Monthly Usage
            </p>

            <div className="mt-4 flex items-end gap-2">
              <p className="text-4xl font-bold text-white">
                {generationsUsed}
              </p>

              <span className="pb-1 text-zinc-500">
                / {generationLimit}
              </span>
            </div>

            <p className="mt-2 text-sm text-zinc-500">
              {remainingGenerations} remaining
            </p>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-orange-400">
            <SparklesIcon />
          </div>
        </div>

        <div className="mt-6 h-2 overflow-hidden rounded-full bg-zinc-800">
          <div
            className="h-full rounded-full bg-orange-500 transition-all duration-500"
            style={{
              width: `${safePercentage}%`,
            }}
          />
        </div>
      </article>
    </section>
  );
}

function DocumentIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </svg>
  );
}

function PlanIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18M7 15h4" />
    </svg>
  );
}

function SparklesIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M12 3l1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2L12 3Z" />
      <path d="M18.5 14l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3Z" />
    </svg>
  );
}