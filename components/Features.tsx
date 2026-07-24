import Link from "next/link";

const features = [
  {
    icon: "✍️",
    title: "AI Post Generator",
    description:
      "Create platform-ready content for Instagram, Facebook, LinkedIn, and X in seconds.",
    status: "Available now",
    available: true,
  },
  {
    icon: "#️⃣",
    title: "Smart Hashtags",
    description:
      "Generate relevant hashtags based on your business, audience, platform, and campaign goal.",
    status: "Available now",
    available: true,
  },
  {
    icon: "🎯",
    title: "Brand Voice",
    description:
      "Keep every post aligned with your business identity using your saved brand profile.",
    status: "Available now",
    available: true,
  },
  {
    icon: "📝",
    title: "Content Library",
    description:
      "Search, edit, duplicate and organize all of your AI-generated content.",
    status: "Available now",
    available: true,
  },
  {
    icon: "🎨",
    title: "AI Image Generator",
    description:
      "Generate stunning marketing images perfectly matching your captions.",
    status: "Coming soon",
    available: false,
  },
  {
    icon: "📅",
    title: "Content Calendar",
    description:
      "Plan your campaigns with a visual publishing calendar.",
    status: "Coming soon",
    available: false,
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-20 bg-[#090909] px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto max-w-3xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-400">
            Features
          </p>

          <h2 className="mt-4 text-5xl font-bold tracking-tight text-white">
            Everything you need to grow
          </h2>

          <p className="mt-6 text-lg leading-8 text-zinc-400">
            Conteixa combines AI writing, brand management and content
            organization into one beautiful workspace.
          </p>

        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => (

            <article
              key={feature.title}
              className={`rounded-3xl border p-8 transition-all duration-300 ${
                feature.available
                  ? "border-white/10 bg-[#141414] hover:-translate-y-1 hover:border-orange-500/30 hover:shadow-[0_18px_45px_rgba(249,115,22,0.10)]"
                  : "border-white/10 bg-[#141414] opacity-75"
              }`}
            >

              {!feature.available && (
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-400">
                  Coming Soon
                </span>
              )}

              <div className="mt-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10 text-3xl">
                {feature.icon}
              </div>

              <h3 className="mt-6 text-xl font-semibold text-white">
                {feature.title}
              </h3>

              <p className="mt-4 leading-7 text-zinc-400">
                {feature.description}
              </p>

              <div className="mt-6 flex items-center gap-2">

                <span
                  className={`h-2 w-2 rounded-full ${
                    feature.available
                      ? "bg-green-400"
                      : "bg-zinc-600"
                  }`}
                />

                <span
                  className={`text-sm ${
                    feature.available
                      ? "text-green-400"
                      : "text-zinc-500"
                  }`}
                >
                  {feature.status}
                </span>

              </div>

            </article>

          ))}

        </div>

        <div className="mt-20 rounded-3xl border border-orange-500/20 bg-[#141414] p-12 text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-400">
            Ready to grow?
          </p>

          <h3 className="mt-4 text-4xl font-bold text-white">
            Create better content in minutes
          </h3>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-zinc-400">
            Join thousands of businesses using AI to create engaging social
            media content faster than ever.
          </p>

          <Link
            href="/signup"
            className="mt-8 inline-flex rounded-2xl bg-orange-500 px-8 py-4 font-semibold text-black transition hover:bg-orange-400"
          >
            Start for Free
          </Link>

        </div>

      </div>
    </section>
  );
}