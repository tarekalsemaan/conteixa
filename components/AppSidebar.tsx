"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "@/components/LogoutButton";
import { supabase } from "@/lib/supabase";

type NavigationItem = {
  label: string;
  href: string;
  icon: ReactNode;
};

type SubscriptionPlan = "free" | "starter" | "pro" | "business";

type ProfileUsage = {
  subscription_plan: SubscriptionPlan;
  monthly_generations: number;
};

const navigationItems: NavigationItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard/home",
    icon: <DashboardIcon />,
  },
  {
    label: "Create",
    href: "/ai-writer",
    icon: <SparklesIcon />,
  },
  {
    label: "Library",
    href: "/posts",
    icon: <ContentIcon />,
  },
  {
    label: "Brand",
    href: "/setup-profile",
    icon: <BrandIcon />,
  },
  {
    label: "Billing",
    href: "/pricing",
    icon: <SettingsIcon />,
  },
];

const planLimits: Record<SubscriptionPlan, number> = {
  free: 5,
  starter: 30,
  pro: 100,
  business: 300,
};

export default function AppSidebar() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [profile, setProfile] = useState<ProfileUsage>({
    subscription_plan: "free",
    monthly_generations: 0,
  });
  const [usageLoading, setUsageLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadProfileUsage() {
      setUsageLoading(true);

      try {
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError) {
          throw userError;
        }

        if (!user) {
          if (active) {
            setUsageLoading(false);
          }

          return;
        }

        const { data, error } = await supabase
          .from("profiles")
          .select("subscription_plan, monthly_generations")
          .eq("id", user.id)
          .single();

        if (error) {
          throw error;
        }

        if (!active || !data) {
          return;
        }

        const plan = isSubscriptionPlan(data.subscription_plan)
          ? data.subscription_plan
          : "free";

        const monthlyGenerations =
          typeof data.monthly_generations === "number"
            ? Math.max(0, data.monthly_generations)
            : 0;

        setProfile({
          subscription_plan: plan,
          monthly_generations: monthlyGenerations,
        });
      } catch (error) {
        console.error("Unable to load sidebar usage:", error);
      } finally {
        if (active) {
          setUsageLoading(false);
        }
      }
    }

    loadProfileUsage();

    return () => {
      active = false;
    };
  }, []);

  function closeMobileSidebar() {
    setMobileOpen(false);
  }

  function isActiveRoute(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const plan = profile.subscription_plan;
  const limit = planLimits[plan];
  const used = Math.min(profile.monthly_generations, limit);
  const remaining = Math.max(limit - profile.monthly_generations, 0);
  const percentage =
    limit > 0
      ? Math.min(Math.round((profile.monthly_generations / limit) * 100), 100)
      : 0;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-zinc-200 bg-white/90 px-4 backdrop-blur-xl lg:hidden">
        <Link href="/ai-writer" className="flex items-center gap-2.5">
          <Logo />

          <span className="text-sm font-semibold tracking-tight text-zinc-950">
            Conteixa
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation"
          aria-expanded={mobileOpen}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 shadow-sm transition hover:bg-zinc-50"
        >
          <MenuIcon />
        </button>
      </header>

      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={closeMobileSidebar}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        aria-label="Application navigation"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-white/10 bg-[#0d0d0f] text-white shadow-2xl transition-transform duration-200 ease-out lg:translate-x-0 lg:shadow-none ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between px-5">
          <Link
            href="/ai-writer"
            onClick={closeMobileSidebar}
            className="flex items-center gap-3"
          >
            <Logo />

            <div>
              <p className="text-sm font-semibold tracking-tight text-white">
                Conteixa
              </p>

              <p className="mt-0.5 text-[10px] font-medium tracking-wide text-zinc-500">
                AI content workspace
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={closeMobileSidebar}
            aria-label="Close navigation"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-white/5 hover:text-white lg:hidden"
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="mt-5 flex-1 overflow-y-auto px-3">
          <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-600">
            Workspace
          </p>

          <div className="space-y-1">
            {navigationItems.map((item) => {
              const active = isActiveRoute(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileSidebar}
                  aria-current={active ? "page" : undefined}
                  className={`group flex h-10 items-center gap-3 rounded-lg px-3 text-sm transition ${
                    active
                      ? "bg-white/10 text-white"
                      : "text-zinc-500 hover:bg-white/5 hover:text-zinc-200"
                  }`}
                >
                  <span
                    className={
                      active
                        ? "text-violet-400"
                        : "text-zinc-600 transition-colors group-hover:text-zinc-300"
                    }
                  >
                    {item.icon}
                  </span>

                  <span className="font-medium">{item.label}</span>

                  {active && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-violet-400" />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="shrink-0 px-3 pb-3">
          <div className="mb-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium capitalize text-zinc-200">
                  {usageLoading ? "Loading..." : `${plan} plan`}
                </p>

                <p className="mt-0.5 text-[10px] text-zinc-600">
                  Monthly generations
                </p>
              </div>

              <Link
                href="/pricing"
                onClick={closeMobileSidebar}
                className="text-[10px] font-medium text-violet-300 transition hover:text-violet-200"
              >
                Manage
              </Link>
            </div>

            <div className="mt-3 flex items-end justify-between">
              {usageLoading ? (
                <>
                  <div className="h-5 w-16 animate-pulse rounded bg-white/10" />
                  <div className="h-3 w-10 animate-pulse rounded bg-white/10" />
                </>
              ) : (
                <>
                  <p className="text-sm font-semibold text-white">
                    {used}
                    <span className="ml-1 text-[10px] font-normal text-zinc-600">
                      / {limit}
                    </span>
                  </p>

                  <p className="text-[10px] text-zinc-600">
                    {remaining} left
                  </p>
                </>
              )}
            </div>

            <div
              className="mt-2 h-1 overflow-hidden rounded-full bg-white/10"
              role="progressbar"
              aria-label="Monthly generation usage"
              aria-valuemin={0}
              aria-valuemax={limit}
              aria-valuenow={used}
            >
              <div
                className="h-full rounded-full bg-violet-400 transition-all duration-500"
                style={{
                  width: usageLoading ? "0%" : `${percentage}%`,
                }}
              />
            </div>
          </div>

          <div className="border-t border-white/10 pt-3">
            <LogoutButton />
          </div>
        </div>
      </aside>
    </>
  );
}

function isSubscriptionPlan(value: unknown): value is SubscriptionPlan {
  return (
    value === "free" ||
    value === "starter" ||
    value === "pro" ||
    value === "business"
  );
}

function Logo() {
  return (
    <div className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-white text-xs font-semibold text-zinc-950">
      <span className="relative z-10">C</span>

      <div className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-violet-400 blur-md" />
      <div className="absolute -bottom-2 -left-2 h-5 w-5 rounded-full bg-cyan-400 blur-md" />
    </div>
  );
}
function DashboardIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="4" rx="1.5" />
      <rect x="14" y="10" width="7" height="11" rx="1.5" />
      <rect x="3" y="13" width="7" height="8" rx="1.5" />
    </svg>
  );
}
function SparklesIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3l1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2L12 3Z" />
      <path d="M18.5 14l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3Z" />
      <path d="M5.5 13l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3Z" />
    </svg>
  );
}

function ContentIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </svg>
  );
}

function BrandIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c.6-4 3.3-6 8-6s7.4 2 8 6" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06-1.6 2.77-.08-.02a1.7 1.7 0 0 0-1.96.45l-.05.08-3.1-1.25-.02-.09a1.7 1.7 0 0 0-1.67-1.33h-.1a1.7 1.7 0 0 0-1.67 1.33l-.02.09-3.1 1.25-.05-.08a1.7 1.7 0 0 0-1.96-.45l-.08.02-1.6-2.77.06-.06A1.7 1.7 0 0 0 4.6 15l-.02-.09L2 12l2.58-2.91.02-.09a1.7 1.7 0 0 0-.34-1.87L4.2 7.07l1.6-2.77.08.02a1.7 1.7 0 0 0 1.96-.45l.05-.08 3.1 1.25.02.09a1.7 1.7 0 0 0 1.67 1.33h.1a1.7 1.7 0 0 0 1.67-1.33l.02-.09 3.1-1.25.05.08a1.7 1.7 0 0 0 1.96.45l.08-.02 1.6 2.77-.06.06a1.7 1.7 0 0 0-.34 1.87l.02.09L22 12l-2.58 2.91Z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}