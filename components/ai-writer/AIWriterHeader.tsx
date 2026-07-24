import Link from "next/link";

export default function AIWriterHeader() {
  return (
    <header className="mb-8 rounded-3xl border border-white/10 bg-[#141414] p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-400">
            AI Writer
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">
            Create AI Content
          </h1>

          <p className="mt-4 max-w-2xl text-zinc-400">
            Generate engaging social media posts, captions, and hashtags tailored
            to your business, audience, and marketing goals in seconds.
          </p>
        </div>

        <Link
          href="/posts"
          className="inline-flex items-center justify-center rounded-2xl bg-orange-500 px-6 py-3 font-semibold text-black transition hover:bg-orange-400"
        >
          Open Library
        </Link>
      </div>
    </header>
  );
}