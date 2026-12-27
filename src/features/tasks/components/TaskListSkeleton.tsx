export function TaskListSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-xl bg-white p-5 shadow-sm"
        >
          <div className="mb-3 h-5 w-1/3 rounded bg-slate-200" />

          <div className="mb-4 h-4 w-2/3 rounded bg-slate-200" />

          <div className="flex gap-3">
            <div className="h-6 w-20 rounded bg-slate-200" />
            <div className="h-6 w-20 rounded bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
}
