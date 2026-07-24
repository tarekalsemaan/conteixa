"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

const BRAND_TONES = [
  "Professional",
  "Friendly",
  "Confident",
  "Educational",
  "Inspirational",
  "Casual",
  "Humorous",
];

function getErrorMessage(error: unknown, fallback: string) {
  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error
  ) {
    return String(error.message);
  }

  return fallback;
}

export default function SetupProfilePage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("");
  const [website, setWebsite] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [brandTone, setBrandTone] = useState("Professional");

  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfile() {
      setError("");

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

        const { data: profile, error: profileError } = await supabase
          .from("profiles")
          .select(
            "full_name, business_name, industry, website, phone, country, city, brand_tone"
          )
          .eq("id", user.id)
          .maybeSingle();

        if (profileError) {
          throw profileError;
        }

        if (profile) {
          setFullName(profile.full_name ?? "");
          setBusinessName(profile.business_name ?? "");
          setIndustry(profile.industry ?? "");
          setWebsite(profile.website ?? "");
          setPhone(profile.phone ?? "");
          setCountry(profile.country ?? "");
          setCity(profile.city ?? "");
          setBrandTone(profile.brand_tone ?? "Professional");
        }
      } catch (error: unknown) {
        console.error("Profile loading error:", error);

        setError(
          getErrorMessage(error, "Unable to load your profile.")
        );
      } finally {
        setIsLoadingProfile(false);
      }
    }

    void loadProfile();
  }, [router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    if (!fullName.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!businessName.trim()) {
      setError("Please enter your business name.");
      return;
    }

    if (!industry.trim()) {
      setError("Please enter your industry.");
      return;
    }

    setIsSaving(true);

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

      const profileData = {
        id: user.id,
        full_name: fullName.trim(),
        business_name: businessName.trim(),
        industry: industry.trim(),
        website: website.trim() || null,
        phone: phone.trim() || null,
        country: country.trim() || null,
        city: city.trim() || null,
        brand_tone: brandTone,
        updated_at: new Date().toISOString(),
      };

      const { error: saveError } = await supabase
        .from("profiles")
        .upsert(profileData, {
          onConflict: "id",
        });

      if (saveError) {
        throw saveError;
      }

      router.push("/dashboard");
      router.refresh();
    } catch (error: unknown) {
      console.error("Profile saving error:", error);

      setError(
        getErrorMessage(
          error,
          "Unable to save your profile. Please try again."
        )
      );
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoadingProfile) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#090909] px-6 py-12 text-white">
        <div className="flex items-center gap-3 text-zinc-400">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/10 border-t-orange-500" />
          <p>Loading your profile...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#090909] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <div className="rounded-3xl border border-white/10 bg-[#141414] p-8">
          <div className="border-b border-white/10 pb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-400">
              Brand Profile
            </p>

            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">
              Build your AI brand
            </h1>

            <p className="mt-4 max-w-2xl text-zinc-400">
              Conteixa uses this information to generate content that matches
              your business, industry and brand voice.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8">
            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                Your name
              </label>

              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(event) =>
                  setFullName(event.target.value)
                }
                placeholder="Tarek Alsemaan"
                autoComplete="name"
                required
                disabled={isSaving}
                className="w-full rounded-2xl border border-white/10 bg-[#0f0f0f] px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition-all focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 disabled:opacity-50"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="businessName"
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                Business name
              </label>

              <input
                id="businessName"
                type="text"
                value={businessName}
                onChange={(event) =>
                  setBusinessName(event.target.value)
                }
                placeholder="Conteixa"
                autoComplete="organization"
                required
                disabled={isSaving}
                className="w-full rounded-2xl border border-white/10 bg-[#0f0f0f] px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition-all focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 disabled:opacity-50"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="industry"
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                Industry
              </label>

              <input
                id="industry"
                type="text"
                value={industry}
                onChange={(event) =>
                  setIndustry(event.target.value)
                }
                placeholder="Real estate, restaurant, consulting..."
                required
                disabled={isSaving}
                className="w-full rounded-2xl border border-white/10 bg-[#0f0f0f] px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition-all focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 disabled:opacity-50"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="brandTone"
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                Brand tone
              </label>

              <select
                id="brandTone"
                value={brandTone}
                onChange={(event) =>
                  setBrandTone(event.target.value)
                }
                disabled={isSaving}
                className="w-full rounded-2xl border border-white/10 bg-[#0f0f0f] px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition-all focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 disabled:opacity-50"
              >
                {BRAND_TONES.map((tone) => (
                  <option key={tone} value={tone}>
                    {tone}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="country"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  Country
                </label>

                <input
                  id="country"
                  type="text"
                  value={country}
                  onChange={(event) =>
                    setCountry(event.target.value)
                  }
                  placeholder="Canada"
                  autoComplete="country-name"
                  disabled={isSaving}
                  className="w-full rounded-2xl border border-white/10 bg-[#0f0f0f] px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition-all focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 disabled:opacity-50"
                />
              </div>

              <div>
                <label
                  htmlFor="city"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  City
                </label>

                <input
                  id="city"
                  type="text"
                  value={city}
                  onChange={(event) =>
                    setCity(event.target.value)
                  }
                  placeholder="Montreal"
                  autoComplete="address-level2"
                  disabled={isSaving}
                  className="w-full rounded-2xl border border-white/10 bg-[#0f0f0f] px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition-all focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 disabled:opacity-50"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="website"
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                Website
              </label>

              <input
                id="website"
                type="url"
                value={website}
                onChange={(event) =>
                  setWebsite(event.target.value)
                }
                placeholder="https://conteixa.com"
                autoComplete="url"
                disabled={isSaving}
                className="w-full rounded-2xl border border-white/10 bg-[#0f0f0f] px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition-all focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 disabled:opacity-50"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                Phone
              </label>

              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(event) =>
                  setPhone(event.target.value)
                }
                placeholder="+1 514 555 1234"
                autoComplete="tel"
                disabled={isSaving}
                className="w-full rounded-2xl border border-white/10 bg-[#0f0f0f] px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition-all focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 disabled:opacity-50"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="mt-5 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSaving}
              className="mt-6 w-full rounded-2xl bg-orange-500 px-5 py-3.5 font-semibold text-black transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSaving ? "Saving profile..." : "Save brand profile"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}