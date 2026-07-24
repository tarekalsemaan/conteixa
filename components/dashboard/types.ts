export type Profile = {
  id: string;
  full_name: string | null;
  business_name: string | null;
  industry: string | null;
  brand_tone: string | null;
  subscription_plan: string | null;
  monthly_generations: number | null;
  total_generations: number | null;
};

export type Post = {
  id: string;
  platform: string;
  caption: string;
  hashtags: string | null;
  created_at: string;
};

export type DashboardStats = {
  totalPosts: number;
  monthlyPosts: number;
  generationsUsed: number;
  remainingGenerations: number;
  generationLimit: number;
  usagePercentage: number;
  planName: string;
};