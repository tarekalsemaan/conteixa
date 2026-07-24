"use client";

import { useRouter } from "next/navigation";

type StatCardProps = {
  title: string;
  value: string;
  href: string;
};

export default function StatCard({
  title,
  value,
  href,
}: StatCardProps) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.push(href)}
      className="group rounded-3xl border border-white/10 bg-[#141414] px-5 py-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-[0_18px_45px_rgba(249,115,22,0.10)]"
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-zinc-400 transition-colors duration-300 group-hover:text-zinc-200">
          {title}
        </p>

        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-orange-400 transition-all duration-300 group-hover:scale-105 group-hover:bg-orange-500 group-hover:text-black">
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
          </svg>
        </div>
      </div>

      <h2 className="mt-5 text-2xl font-semibold tracking-tight text-zinc-100">
        {value}
      </h2>
    </button>
  );
}