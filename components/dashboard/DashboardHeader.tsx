import Link from "next/link";

type DashboardHeaderProps = {
  businessName: string | null;
};

export default function DashboardHeader({
  businessName,
}: DashboardHeaderProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111111] px-6 py-7 sm:px-8 sm:py-8">
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-500/15 blur-[120px]" />

      <div className="pointer-events-none absolute bottom-0 left-1/3 h-36 w-36 rounded-full bg-orange-400/10 blur-[90px]" />

      <div className="relative z-10 max-w-3xl">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-orange-400">
          <span className="h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_12px_rgba(251,146,60,0.95)]" />
          Conteixa AI
        </div>

        {/* Title */}
        <h1 className="mt-5 text-2xl font-bold tracking-tight leading-tight sm:text-[2.7rem]">
          <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400 bg-clip-text text-transparent">
            AI Marketing Assistant
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
          Create professional marketing content with AI—from a single idea to a
          complete campaign
          {businessName ? ` for ${businessName}.` : "."}
        </p>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/ai-writer"
            className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-black transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-400 hover:shadow-[0_14px_35px_rgba(249,115,22,0.28)]"
          >
            Start Creating
            <ArrowIcon />
          </Link>

          <Link
            href="/posts"
            className="inline-flex items-center rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-white transition-all duration-200 hover:border-orange-500/40 hover:bg-orange-500/10"
          >
            View Library
          </Link>
        </div>
      </div>
    </section>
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
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}