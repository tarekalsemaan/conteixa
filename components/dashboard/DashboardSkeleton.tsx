export default function DashboardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-4 w-36 rounded bg-slate-200" />

      <div className="mt-4 h-10 w-80 max-w-full rounded bg-slate-200" />

      <div className="mt-3 h-5 w-96 max-w-full rounded bg-slate-200" />

      <div className="mt-8 h-56 rounded-3xl bg-slate-200" />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-48 rounded-3xl bg-slate-200"
          />
        ))}
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="h-96 rounded-3xl bg-slate-200" />
        <div className="h-96 rounded-3xl bg-slate-200" />
      </div>
    </div>
  );
}