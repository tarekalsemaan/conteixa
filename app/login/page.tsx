"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setIsLoading(true);

    try {
      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        throw loginError;
      }

      router.push("/setup-profile");
      router.refresh();
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Unable to log in. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#090909] px-4 py-12 text-white sm:px-6">
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-orange-500/10 blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-3"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500 text-lg font-bold text-black">
              C
            </span>

            <span className="text-xl font-semibold tracking-tight text-white">
              Conteixa
            </span>
          </Link>

          <p className="mt-4 text-sm text-zinc-500">
            AI-powered social media content for growing businesses.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#141414] p-6 shadow-2xl shadow-black/30 sm:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-400">
              Welcome back
            </p>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white">
              Log in to Conteixa
            </h1>

            <p className="mt-3 text-sm leading-6 text-zinc-400">
              Access your dashboard, content library, brand profile, and AI
              writing tools.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-8">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
                disabled={isLoading}
                className="h-12 w-full rounded-2xl border border-white/10 bg-[#0f0f0f] px-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              />
            </div>

            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between gap-4">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-zinc-300"
                >
                  Password
                </label>

                <Link
                  href="/forgot-password"
                  className="text-sm font-medium text-orange-400 transition hover:text-orange-300"
                >
                  Forgot password?
                </Link>
              </div>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                minLength={6}
                disabled={isLoading}
                className="h-12 w-full rounded-2xl border border-white/10 bg-[#0f0f0f] px-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 disabled:cursor-not-allowed disabled:opacity-60"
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
              disabled={isLoading}
              className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-2xl bg-orange-500 px-5 font-semibold text-black transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:bg-orange-500/40 disabled:text-black/60"
            >
              {isLoading ? (
                <>
                  <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                  Logging in...
                </>
              ) : (
                "Log in"
              )}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-zinc-500">
            Do not have an account?{" "}
            <Link
              href="/signup"
              className="font-semibold text-orange-400 transition hover:text-orange-300"
            >
              Create one
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-zinc-600">
          By continuing, you agree to Conteixa&apos;s terms and privacy policy.
        </p>
      </div>
    </main>
  );
}