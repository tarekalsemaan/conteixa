"use client";

import Link from "next/link";
import type { GeneratedContent } from "./types";

type GeneratedResultProps = {
  result: GeneratedContent | null;
  copied: boolean;
  onCopy: () => void;
};

export default function GeneratedResult({
  result,
  copied,
  onCopy,
}: GeneratedResultProps) {
  if (!result) {
    return null;
  }

  return (
    <section className="mt-8 rounded-3xl border border-white/10 bg-[#141414]">
      <div className="flex flex-col gap-6 border-b border-white/10 p-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-400">
            AI Output
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
            Your content is ready
          </h2>

          <p className="mt-3 text-zinc-400">
            Review the generated content, copy it, or save it for future use in
            your content library.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onCopy}
            className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3 font-medium text-zinc-300 transition hover:border-orange-500/30 hover:bg-orange-500/10 hover:text-orange-400"
          >
            {copied ? "Copied!" : "Copy"}
          </button>

          <Link
            href="/posts"
            className="rounded-2xl bg-orange-500 px-6 py-3 font-semibold text-black transition hover:bg-orange-400"
          >
            Open Library
          </Link>
        </div>
      </div>

      <div className="space-y-8 p-8">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Post
          </h3>

          <div className="mt-3 rounded-2xl border border-white/10 bg-[#0f0f0f] p-6">
            <p className="whitespace-pre-wrap leading-7 text-zinc-200">
              {result.post}
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Caption
          </h3>

          <div className="mt-3 rounded-2xl border border-white/10 bg-[#0f0f0f] p-6">
            <p className="whitespace-pre-wrap leading-7 text-zinc-200">
              {result.caption}
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Hashtags
          </h3>

          <div className="mt-4 flex flex-wrap gap-2">
            {result.hashtags.map((tag, index) => (
              <span
                key={`${tag}-${index}`}
                className="rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1.5 text-sm font-medium text-orange-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}