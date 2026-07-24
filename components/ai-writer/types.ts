export type GeneratedContent = {
  post: string;
  caption: string;
  hashtags: string[];
};

export type ApiError = {
  error?: string;
};

export type Profile = {
  id: string;
  full_name: string | null;
  business_name: string | null;
  industry: string | null;
  brand_tone: string | null;
  country: string | null;
  city: string | null;
  website: string | null;
};