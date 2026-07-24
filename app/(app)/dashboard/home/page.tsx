"use client";
import AIInsights from "@/components/dashboard/AIInsights";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import AIQuickCreate from "@/components/dashboard/AIQuickCreate";
import StatCard from "@/components/dashboard/StatCard";
import RecentPosts from "@/components/dashboard/RecentPosts";
import type { Post } from "@/components/dashboard/types";

type Plan = "free" | "starter" | "pro" | "business";

type DashboardData = {
  subscription_plan: Plan;
  monthly_generations: number;
  business_name: string | null;
  brand_health: number;
};

const planLimits: Record<Plan, number> = {
  free: 5,
  starter: 30,
  pro: 100,
  business: 300,
};

export default function DashboardHomePage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<DashboardData>({
    subscription_plan: "free",
    monthly_generations: 0,
    business_name: null,
    brand_health: 0,
    });
  const [savedPosts, setSavedPosts] = useState(0);
  const [recentPosts, setRecentPosts] = useState<Post[]>([]);

  useEffect(() => {
    void loadDashboard();
  }, []);

  async function loadDashboard() {
    setLoading(true);

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) {
        throw userError;
      }

      if (!user) {
        router.replace("/login");
        return;
      }

      const [profileResult, countResult, recentPostsResult] =
        await Promise.all([
          supabase
            .from("profiles")
            .select(
  "subscription_plan, monthly_generations, business_name, brand_health"
)
            .eq("id", user.id)
            .single(),

          supabase
            .from("posts")
            .select("*", {
              count: "exact",
              head: true,
            })
            .eq("user_id", user.id),

          supabase
            .from("posts")
            .select("id, platform, caption, hashtags, created_at")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false })
            .limit(3),
        ]);

      if (profileResult.error) {
        console.error("Profile loading error:", profileResult.error);
      } else if (profileResult.data) {
        setProfile({
            subscription_plan: isPlan(profileResult.data.subscription_plan)
                ? profileResult.data.subscription_plan
                : "free",

            monthly_generations:
                typeof profileResult.data.monthly_generations === "number"
                ? profileResult.data.monthly_generations
                : 0,

            business_name: profileResult.data.business_name ?? null,

            brand_health:
                typeof profileResult.data.brand_health === "number"
                ? profileResult.data.brand_health
                : 0,
            });
      }

      if (countResult.error) {
        console.error("Saved posts count error:", countResult.error);
      } else {
        setSavedPosts(countResult.count ?? 0);
      }

      if (recentPostsResult.error) {
        console.error("Recent posts loading error:", recentPostsResult.error);
      } else {
        setRecentPosts((recentPostsResult.data ?? []) as Post[]);
      }
    } catch (error) {
      console.error("Dashboard loading error:", error);
    } finally {
      setLoading(false);
    }
  }

  const generationLimit = planLimits[profile.subscription_plan];

  return (
    <main className="min-h-screen bg-[#090909] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AIQuickCreate />

        <div className="mt-6">
        <AIInsights
        plan={profile.subscription_plan}
        monthlyUsage={profile.monthly_generations}
        monthlyLimit={generationLimit}
        hasBrand={!!profile.business_name}
        savedPosts={savedPosts}
        />
        </div>

        <section className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
            title="Current Plan"
            value={
            loading
                ? "..."
                : profile.subscription_plan.charAt(0).toUpperCase() +
                profile.subscription_plan.slice(1)
            }
            href="/pricing"
            />

            <StatCard
            title="Monthly Usage"
            value={
                loading
                ? "..."
                : `${profile.monthly_generations} / ${generationLimit}`
            }
            href="/ai-writer"
            />

            <StatCard
            title="Saved Posts"
            value={loading ? "..." : savedPosts.toString()}
            href="/posts"
            />

           <StatCard
            title="Brand Health"
            value={loading ? "..." : `${profile.brand_health}%`}
            href="/setup-profile"
            />
        </section>

        <div className="mt-8">
          {loading ? (
            <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#121212] p-6">
              <div className="h-7 w-40 animate-pulse rounded bg-white/10" />

              <div className="mt-6 space-y-4">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-24 animate-pulse rounded-2xl border border-white/10 bg-white/[0.03]"
                  />
                ))}
              </div>
            </section>
          ) : (
            <RecentPosts posts={recentPosts} />
          )}
        </div>
      </div>
    </main>
  );
}

function isPlan(value: unknown): value is Plan {
  return (
    value === "free" ||
    value === "starter" ||
    value === "pro" ||
    value === "business"
  );
}