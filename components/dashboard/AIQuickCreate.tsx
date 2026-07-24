"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const contentTypes = [
  "Instagram",
  "LinkedIn",
  "Facebook",
  "Email",
  "Blog",
];

export default function AIQuickCreate() {
  const router = useRouter();

  const [prompt, setPrompt] = useState("");
  const [selectedType, setSelectedType] = useState("Instagram");

  function handleGenerate() {
    const trimmedPrompt = prompt.trim();
    const searchParams = new URLSearchParams();

    searchParams.set("platform", selectedType);

    if (trimmedPrompt) {
      searchParams.set("prompt", trimmedPrompt);
    }

    router.push(`/ai-writer?${searchParams.toString()}`);
  }

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#121212] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.24)] sm:p-6">
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-orange-500/8 blur-[100px]" />

      <div className="relative">
        <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-orange-400">
          <SparklesIcon />
          Quick create
        </div>

        <h1 className="mt-3 text-xl font-semibold tracking-tight text-zinc-200 sm:text-3xl">
          What would you like to create today?
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
          Start with an idea and let Conteixa prepare a brand-aligned first
          draft.
        </p>

        <div className="mt-5 rounded-2xl border border-white/10 bg-black/25 p-3 transition focus-within:border-orange-500/40 focus-within:shadow-[0_0_0_3px_rgba(249,115,22,0.06)]">
          <textarea
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Start typing your idea..."
            rows={2}
            className="w-full resize-none bg-transparent px-2 py-2 text-sm leading-6 text-zinc-200 outline-none placeholder:text-zinc-600 sm:text-[15px]"
          />

          <div className="mt-3 flex flex-col gap-3 border-t border-white/10 pt-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {contentTypes.map((type) => {
                const isSelected = selectedType === type;

                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={
                      isSelected
                        ? "rounded-full border border-orange-500 bg-orange-500 px-4 py-2 text-xs font-semibold text-black transition"
                        : "rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-zinc-400 transition hover:border-orange-500/30 hover:text-zinc-200"
                    }
                  >
                    {type}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-black transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-400 hover:shadow-[0_12px_30px_rgba(249,115,22,0.2)]"
            >
              Generate with AI
              <ArrowIcon />
            </button>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-zinc-600">
          <span>Captions</span>
          <span>Hashtags</span>
          <span>Campaign ideas</span>
          <span>Brand-aligned content</span>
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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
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
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}