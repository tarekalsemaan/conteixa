import Link from "next/link";
import type { Profile } from "./types";
import { capitalize } from "./dashboard-utils";

type BrandProfileCardProps = {
  profile: Profile | null;
  planName: string;
  generationsUsed: number;
  generationLimit: number;
  usagePercentage: number;
};

export default function BrandProfileCard({
  profile,
  planName,
  generationsUsed,
  generationLimit,
  usagePercentage,
}: BrandProfileCardProps) {
  const businessInitial = (profile?.business_name || "C")
    .charAt(0)
    .toUpperCase();

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-950">
            Brand profile
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Used to personalize your content
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-lg font-extrabold text-indigo-700">
          {businessInitial}
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <ProfileItem
          label="Business"
          value={profile?.business_name || "Not added"}
        />

        <ProfileItem
          label="Industry"
          value={profile?.industry || "Not added"}
        />

        <ProfileItem
          label="Brand tone"
          value={profile?.brand_tone || "Not added"}
        />

        <ProfileItem
          label="Plan"
          value={capitalize(planName)}
        />
      </div>

      <div className="mt-6 rounded-2xl bg-slate-50 p-4">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-bold text-slate-800">
            Content usage
          </p>

          <span className="text-xs font-bold text-slate-500">
            {usagePercentage}%
          </span>
        </div>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 transition-all"
            style={{ width: `${usagePercentage}%` }}
          />
        </div>

        <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
          <span>{generationsUsed} used</span>
          <span>{generationLimit} total</span>
        </div>
      </div>

      <div className="mt-6 grid gap-3">
        <Link
          href="/settings"
          className="inline-flex w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
        >
          Edit brand profile
        </Link>

        {planName === "free" && (
          <Link
            href="/pricing"
            className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-100 transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Upgrade plan
          </Link>
        )}
      </div>
    </section>
  );
}

function ProfileItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4 last:border-b-0 last:pb-0">
      <span className="text-sm text-slate-500">
        {label}
      </span>

      <span className="max-w-[60%] truncate text-right text-sm font-bold capitalize text-slate-800">
        {value}
      </span>
    </div>
  );
}