"use client";

import type { FormEvent } from "react";

type ContentFormProps = {
  platform: string;
  tone: string;
  audience: string;
  goal: string;
  error: string;
  successMessage: string;
  isGenerating: boolean;
  onPlatformChange: (value: string) => void;
  onToneChange: (value: string) => void;
  onAudienceChange: (value: string) => void;
  onGoalChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export default function ContentForm({
  platform,
  tone,
  audience,
  goal,
  error,
  successMessage,
  isGenerating,
  onPlatformChange,
  onToneChange,
  onAudienceChange,
  onGoalChange,
  onSubmit,
}: ContentFormProps) {
  const inputClassName =
    "h-12 w-full rounded-2xl border border-white/10 bg-[#0f0f0f] px-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-white/10 bg-[#141414] p-6 sm:p-8"
    >
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-400">
          Campaign details
        </p>

        <label
          htmlFor="goal"
          className="mt-3 block text-2xl font-semibold tracking-tight text-white"
        >
          What would you like to post today?
        </label>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
          Describe your promotion, announcement, product, service, event, or
          content idea.
        </p>

        <textarea
          id="goal"
          name="goal"
          rows={7}
          value={goal}
          onChange={(event) => onGoalChange(event.target.value)}
          placeholder="Example: Promote our weekend family menu and encourage customers to reserve a table."
          disabled={isGenerating}
          className="mt-5 min-h-[220px] w-full resize-none rounded-3xl border border-white/10 bg-[#0f0f0f] px-6 py-5 text-[15px] leading-7 text-white outline-none transition placeholder:text-zinc-600 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 disabled:cursor-not-allowed disabled:opacity-60"
        />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div>
          <label
            htmlFor="platform"
            className="mb-2 block text-sm font-medium text-zinc-300"
          >
            Platform
          </label>

          <select
            id="platform"
            value={platform}
            onChange={(event) => onPlatformChange(event.target.value)}
            disabled={isGenerating}
            className={inputClassName}
          >
            <option value="Instagram">Instagram</option>
            <option value="Facebook">Facebook</option>
            <option value="LinkedIn">LinkedIn</option>
            <option value="X">X</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="tone"
            className="mb-2 block text-sm font-medium text-zinc-300"
          >
            Tone
          </label>

          <select
            id="tone"
            value={tone}
            onChange={(event) => onToneChange(event.target.value)}
            disabled={isGenerating}
            className={inputClassName}
          >
            <option value="Professional">Professional</option>
            <option value="Friendly">Friendly</option>
            <option value="Funny">Funny</option>
            <option value="Luxury">Luxury</option>
            <option value="Inspiring">Inspiring</option>
            <option value="Educational">Educational</option>
            <option value="Persuasive">Persuasive</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="audience"
            className="mb-2 block text-sm font-medium text-zinc-300"
          >
            Target audience
          </label>

          <input
            id="audience"
            type="text"
            value={audience}
            onChange={(event) => onAudienceChange(event.target.value)}
            placeholder="Families in USA"
            disabled={isGenerating}
            className={inputClassName}
          />
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-6 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          {error}
        </p>
      )}

      {successMessage && (
        <p
          role="status"
          className="mt-6 rounded-2xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-300"
        >
          {successMessage}
        </p>
      )}

      <div className="mt-8 flex flex-col-reverse gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-zinc-500">
          Generated content is saved automatically to your library.
        </p>

        <button
          type="submit"
          disabled={isGenerating}
          className="inline-flex h-12 items-center justify-center rounded-2xl bg-orange-500 px-6 text-sm font-semibold text-black transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:bg-orange-500/40 disabled:text-black/60"
        >
          {isGenerating ? (
            <>
              <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
              Generating...
            </>
          ) : (
            <>
              <span className="mr-2 text-base">✦</span>
              Generate content
            </>
          )}
        </button>
      </div>
    </form>
  );
}