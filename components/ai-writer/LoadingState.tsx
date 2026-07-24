export default function LoadingState() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6">
      <div className="rounded-3xl border border-zinc-200 bg-white px-10 py-10 text-center shadow-sm">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-zinc-200 border-t-violet-600" />

        <p className="mt-5 text-sm font-medium text-zinc-600">
          Loading your workspace...
        </p>
      </div>
    </main>
  );
}