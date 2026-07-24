"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090909]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 font-bold text-black shadow-lg shadow-orange-500/20">
            C
          </div>

          <div>
            <p className="text-lg font-bold text-white">Conteixa</p>
            <p className="-mt-1 text-xs text-zinc-500">
              AI Content Studio
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/#features"
            className="text-sm font-medium text-zinc-400 transition hover:text-orange-400"
          >
            Features
          </Link>

          <Link
            href="/#pricing"
            className="text-sm font-medium text-zinc-400 transition hover:text-orange-400"
          >
            Pricing
          </Link>

          <Link
            href="/#faq"
            className="text-sm font-medium text-zinc-400 transition hover:text-orange-400"
          >
            FAQ
          </Link>
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden rounded-xl border border-white/10 bg-white/[0.03] px-5 py-2 text-sm font-medium text-zinc-300 transition hover:border-orange-500/30 hover:bg-orange-500/10 hover:text-orange-400 sm:inline-flex"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="inline-flex rounded-xl bg-orange-500 px-5 py-2 text-sm font-semibold text-black transition hover:bg-orange-400"
          >
            Start Free
          </Link>
        </div>
      </div>
    </header>
  );
}