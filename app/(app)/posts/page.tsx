"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Post = {
  id: string;
  user_id: string;
  business_name: string | null;
  platform: string;
  tone: string | null;
  prompt: string | null;
  caption: string;
  hashtags: string | null;
  created_at: string;
  updated_at: string;
};

export default function PostsPage() {
  const router = useRouter();

  const [posts, setPosts] = useState<Post[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  useEffect(() => {
    loadPosts();
  }, []);

  async function loadPosts() {
    setLoading(true);
    setMessage("");

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      router.push("/login");
      return;
    }

    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error loading posts:", error);
      setMessage(error.message);
      setLoading(false);
      return;
    }

    setPosts(data ?? []);
    setLoading(false);
  }

  async function deletePost(postId: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmed) {
      return;
    }

    setDeletingId(postId);
    setMessage("");

    const { error } = await supabase
      .from("posts")
      .delete()
      .eq("id", postId);

    if (error) {
      console.error("Error deleting post:", error);
      setMessage(error.message);
      setDeletingId(null);
      return;
    }

    setPosts((currentPosts) =>
      currentPosts.filter((post) => post.id !== postId)
    );

    setMessage("Post deleted successfully.");
    setDeletingId(null);
  }

  async function copyPost(post: Post) {
    const content = [post.caption, post.hashtags]
      .filter(Boolean)
      .join("\n\n");

    try {
      await navigator.clipboard.writeText(content);
      setMessage("Post copied to clipboard.");
    } catch (error) {
      console.error("Copy failed:", error);
      setMessage("Unable to copy the post.");
    }
  }

  async function duplicatePost(post: Post) {
    setMessage("");

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      router.push("/login");
      return;
    }

    const { data, error } = await supabase
      .from("posts")
      .insert({
        user_id: user.id,
        business_name: post.business_name,
        platform: post.platform,
        tone: post.tone,
        prompt: post.prompt,
        caption: post.caption,
        hashtags: post.hashtags,
      })
      .select()
      .single();

    if (error) {
      console.error("Error duplicating post:", error);
      setMessage(error.message);
      return;
    }

    setPosts((currentPosts) => [data, ...currentPosts]);
    setMessage("Post duplicated successfully.");
  }

  const filteredPosts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return posts;
    }

    return posts.filter((post) => {
      const searchableText = [
        post.business_name,
        post.platform,
        post.tone,
        post.prompt,
        post.caption,
        post.hashtags,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedSearch);
    });
  }, [posts, search]);

  return (
    <main className="min-h-screen bg-[#090909] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 rounded-3xl border border-white/10 bg-[#141414] p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-400">
                Library
              </p>

              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">
                Your Content Library
              </h1>

              <p className="mt-4 max-w-2xl text-zinc-400">
                View, search, copy, edit and manage all of your AI-generated posts.
              </p>
            </div>

            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="rounded-2xl bg-orange-500 px-6 py-3 font-semibold text-black transition hover:bg-orange-400"
            >
              Create New Post
            </button>
          </div>
        </div>

        <div className="mb-6 rounded-3xl border border-white/10 bg-[#141414] p-5">
          <label
            htmlFor="search"
            className="mb-2 block text-sm font-medium text-zinc-300"
          >
            Search posts
          </label>

          <input
            id="search"
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by platform, caption, tone, or hashtags..."
            className="w-full rounded-2xl border border-white/10 bg-[#0f0f0f] px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition-all focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
          />
        </div>

        {message && (
          <div className="mb-6 rounded-2xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-green-300">
            {message}
          </div>
        )}

        {loading ? (
          <div className="rounded-3xl border border-white/10 bg-[#141414] p-10 text-center shadow-sm">
            <p className="text-zinc-400">Loading posts...</p>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#141414] p-10 text-center shadow-sm">
            <div className="text-5xl">✍️</div>

            <h2 className="mt-4 text-xl font-semibold text-white">
              {posts.length === 0
                ? "No saved posts yet"
                : "No matching posts found"}
            </h2>

            <p className="mt-2 text-zinc-400">
              {posts.length === 0
                ? "Your generated posts will appear here."
                : "Try searching with different words."}
            </p>

            {posts.length === 0 && (
              <button
                type="button"
                onClick={() => router.push("/dashboard")}
                className="mt-6 rounded-2xl bg-orange-500 px-5 py-3 font-semibold text-black transition hover:bg-orange-400"
              >
                Generate your first post
              </button>
            )}
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm text-zinc-500">
              {filteredPosts.length}{" "}
              {filteredPosts.length === 1 ? "post" : "posts"}
            </p>

            <div className="grid gap-6 lg:grid-cols-2">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col rounded-3xl border border-white/10 bg-[#141414] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/30 hover:shadow-[0_18px_45px_rgba(249,115,22,0.10)]"
                >
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-sm font-medium capitalize text-orange-400">
                        {post.platform}
                      </span>

                      {post.tone && (
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm font-medium capitalize text-zinc-300">
                          {post.tone}
                        </span>
                      )}
                    </div>

                    <time className="text-sm text-zinc-500">
                      {new Date(post.created_at).toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </time>
                  </div>

                  {post.business_name && (
                    <p className="mb-3 text-sm font-medium text-zinc-500">
                      {post.business_name}
                    </p>
                  )}

                  <p className="line-clamp-4 whitespace-pre-wrap leading-7 text-zinc-200">
                    {post.caption}
                  </p>

                  {post.hashtags && (
                    <p className="mt-4 whitespace-pre-wrap font-medium text-orange-400">
                      {post.hashtags}
                    </p>
                  )}

                  {post.prompt && (
                    <div className="mt-5 rounded-2xl border border-white/10 bg-[#0f0f0f] p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                        Original prompt
                      </p>

                      <p className="mt-2 text-sm leading-6 text-zinc-300">
                        {post.prompt}
                      </p>
                    </div>
                  )}

                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    <button
                      type="button"
                      onClick={() => copyPost(post)}
                      className="rounded-xl border border-white/10 bg-[#141414]/[0.03] px-3 py-2 text-sm font-medium text-zinc-300 transition hover:border-orange-500/30 hover:bg-orange-500/10 hover:text-orange-400"
                    >
                      Copy
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedPost(post)}
                      className="rounded-xl border border-white/10 bg-[#141414]/[0.03] px-3 py-2 text-sm font-medium text-zinc-300 transition hover:border-orange-500/30 hover:bg-orange-500/10 hover:text-orange-400"
                    >
                      View
                    </button>

                    <button
                      type="button"
                      onClick={() => router.push(`/posts/${post.id}/edit`)}
                      className="rounded-xl border border-white/10 bg-[#141414]/[0.03] px-3 py-2 text-sm font-medium text-zinc-300 transition hover:border-orange-500/30 hover:bg-orange-500/10 hover:text-orange-400"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => deletePost(post.id)}
                      disabled={deletingId === post.id}
                      className="rounded-xl border border-red-500/20 bg-red-500/5 px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {deletingId === post.id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
      {selectedPost && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                onClick={() => setSelectedPost(null)}
              >
                <div
                  className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#141414] p-6 shadow-2xl"
                  onClick={(event) => event.stopPropagation()}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-sm font-medium capitalize text-orange-400">
                          {selectedPost.platform}
                        </span>

                        {selectedPost.tone && (
                          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm font-medium capitalize text-zinc-300">
                            {selectedPost.tone}
                          </span>
                        )}
                      </div>

                      <p className="mt-3 text-sm text-zinc-500">
                        {new Date(selectedPost.created_at).toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedPost(null)}
                      className="rounded-xl p-2 text-zinc-500 transition hover:bg-white/10 hover:text-white"
                      aria-label="Close modal"
                    >
                      ✕
                    </button>
                  </div>

                  {selectedPost.business_name && (
                    <h2 className="mt-6 text-xl font-semibold text-white">
                      {selectedPost.business_name}
                    </h2>
                  )}

                  <div className="mt-4 whitespace-pre-wrap leading-7 text-zinc-300">
                    {selectedPost.caption}
                  </div>

                  {selectedPost.hashtags && (
                    <div className="mt-5 whitespace-pre-wrap font-medium text-orange-400">
                      {selectedPost.hashtags}
                    </div>
                  )}

                  {selectedPost.prompt && (
                    <div className="mt-6 rounded-xl bg-[#0f0f0f] p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                        Original prompt
                      </p>

                      <p className="mt-2 text-sm text-zinc-300">
                        {selectedPost.prompt}
                      </p>
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-white/10 pt-5">
                    <button
                      type="button"
                      onClick={() => copyPost(selectedPost)}
                      className="rounded-xl border border-white/10 bg-[#141414]/[0.03] px-3 py-2 text-sm font-medium text-zinc-300 transition hover:border-orange-500/30 hover:bg-orange-500/10 hover:text-orange-400 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:bg-slate-100"
                    >
                      Copy
                    </button>

                    <button
                      type="button"
                      onClick={() => router.push(`/posts/${selectedPost.id}/edit`)}
                      className="rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-orange-400"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedPost(null)}
                      className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-zinc-300 transition hover:border-orange-500/30 hover:bg-orange-500/10 hover:text-orange-400"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}      
            
    </main>
  );
}