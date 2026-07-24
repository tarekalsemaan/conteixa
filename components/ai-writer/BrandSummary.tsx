import Link from "next/link";
import type { Profile } from "./types";

type BrandSummaryProps = {
  profile: Profile;
};

export default function BrandSummary({
  profile,
}: BrandSummaryProps) {
  const businessInitial = (
    profile.business_name || "B"
  )
    .charAt(0)
    .toUpperCase();

  const location = [profile.city, profile.country]
    .filter(Boolean)
    .join(", ");

  return (
    <section className="mb-8 rounded-3xl border border-white/10 bg-[#141414] overflow-hidden">
      <div className="flex flex-col gap-8 p-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-orange-500 text-2xl font-bold text-black">
            {businessInitial}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400">
              Brand Profile
            </p>

            <h2 className="mt-2 text-3xl font-semibold text-white">
              {profile.business_name || "Business name missing"}
            </h2>

            <p className="mt-2 text-zinc-400">
              {profile.industry || "Industry missing"}
              {location ? ` • ${location}` : ""}
            </p>
          </div>
        </div>

        <Link
          href="/setup-profile"
          className="inline-flex items-center justify-center rounded-2xl bg-orange-500 px-6 py-3 font-semibold text-black transition hover:bg-orange-400"
        >
          Edit Profile
        </Link>
      </div>

      <div className="grid border-t border-white/10 lg:grid-cols-3">
        <div className="p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Industry
          </p>

          <p className="mt-2 font-medium text-white">
            {profile.industry || "Not specified"}
          </p>
        </div>

        <div className="border-t border-white/10 p-6 lg:border-l lg:border-t-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Brand Tone
          </p>

          <p className="mt-2 font-medium text-white">
            {profile.brand_tone || "Professional"}
          </p>
        </div>

        <div className="border-t border-white/10 p-6 lg:border-l lg:border-t-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Location
          </p>

          <p className="mt-2 font-medium text-white">
            {location || "Not specified"}
          </p>
        </div>
      </div>
    </section>
  );
}