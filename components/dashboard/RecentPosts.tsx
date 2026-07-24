import Link from "next/link";
import type { Post } from "./types";
import { ArrowIcon, CreateIcon } from "./DashboardIcons";
import { formatDate } from "./dashboard-utils";

type RecentPostsProps = {
  posts: Post[];
};

export default function RecentPosts({ posts }: RecentPostsProps) {
  return (
    <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#121212] shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-5 sm:px-7">
        <div>
          <h2 className="text-xl font-bold text-white">
            Recent content
          </h2>

          <p className="mt-1 text-sm text-zinc-500">
            Your latest generated social media posts
          </p>
        </div>

        <Link
          href="/posts"
          className="inline-flex items-center gap-2 text-sm font-bold text-orange-400 transition hover:text-orange-300"
        >
          View all
          <ArrowIcon />
        </Link>
      </div>

      <div className="p-6 sm:p-7">
        {posts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10 text-orange-400">
              <CreateIcon />
            </div>

            <h3 className="mt-4 font-bold text-white">
              No posts created yet
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-zinc-500">
              Create your first AI-generated social media post and it will appear
              here.
            </p>

            <Link
              href="/ai-writer"
              className="mt-5 inline-flex rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-black transition hover:bg-orange-400"
            >
              Create first post
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <article
                key={post.id}
                className="group rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-all duration-200 hover:border-orange-500/40 hover:bg-orange-500/[0.04]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-xs font-bold capitalize text-orange-400">
                        {post.platform}
                      </span>

                      <time className="text-xs text-zinc-500">
                        {formatDate(post.created_at)}
                      </time>
                    </div>

                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-zinc-300">
                      {post.caption}
                    </p>

                    {post.hashtags && (
                      <p className="mt-2 line-clamp-1 text-sm font-medium text-orange-400">
                        {post.hashtags}
                      </p>
                    )}
                  </div>

                  <Link
                    href={`/posts/${post.id}/edit`}
                    aria-label="Edit post"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-500 opacity-0 transition-all duration-200 hover:border-orange-500/40 hover:bg-orange-500/10 hover:text-orange-400 group-hover:opacity-100"
                  >
                    <ArrowIcon />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}