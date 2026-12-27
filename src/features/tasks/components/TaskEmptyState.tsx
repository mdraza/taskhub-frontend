export function TaskEmptyState() {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
      <h2 className="text-xl font-semibold text-slate-800">No tasks found</h2>

      <p className="mt-2 text-sm text-slate-500">
        There are no tasks to display right now.
      </p>
    </div>
  );
}
