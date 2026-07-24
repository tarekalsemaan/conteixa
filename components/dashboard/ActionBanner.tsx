import Link from "next/link";

export default function ActionBanner() {
  return (
    <section className="mt-8 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
      <div className="grid gap-0 lg:grid-cols-[1fr_320px]">
        <div className="p-6 sm:p-7">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
              <SparklesIcon />
            </span>

            <p className="text-xs font-medium text-zinc-500">
              AI content assistant
            </p>
          </div>

          <h2 className="mt-5 max-w-2xl text-xl font-semibold tracking-[-0.025em] text-zinc-950 sm:text-2xl">
            Turn a campaign idea into ready-to-publish content.
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-500">
            Select a platform, describe your goal, and generate a polished post
            with a caption and hashtags.
          </p>

          <Link
            href="/ai-writer"
            className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-zinc-950 px-4 text-sm font-medium text-white transition hover:bg-zinc-800"
          >
            Start creating
            <ArrowIcon />
          </Link>
        </div>

        <div className="relative min-h-56 overflow-hidden border-t border-zinc-200 bg-[#111114] lg:border-l lg:border-t-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.28),transparent_45%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(34,211,238,0.16),transparent_42%)]" />

          <div className="relative flex h-full min-h-56 items-center justify-center p-6">
            <div className="w-full max-w-[230px] rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-zinc-400">
                  Content brief
                </span>

                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.9)]" />
              </div>

              <div className="mt-5 space-y-3">
                <div className="h-2 w-3/4 rounded-full bg-white/15" />
                <div className="h-2 w-full rounded-full bg-white/10" />
                <div className="h-2 w-5/6 rounded-full bg-white/10" />
              </div>

              <div className="mt-5 flex gap-2">
                <span className="rounded-md bg-violet-400/15 px-2 py-1 text-[10px] text-violet-300">
                  Instagram
                </span>

                <span className="rounded-md bg-white/5 px-2 py-1 text-[10px] text-zinc-400">
                  Professional
                </span>
              </div>

              <div className="mt-5 flex items-center gap-2 text-[11px] text-zinc-400">
                <SparklesIcon />
                Generating content...
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SparklesIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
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
      strokeWidth="1.8"
    >
      <path d="M5 12h14" />
      <path d="m14 7 5 5-5 5" />
    </svg>
  );
}