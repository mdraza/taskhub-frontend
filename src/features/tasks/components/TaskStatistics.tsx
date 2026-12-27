interface TaskStatisticsProps {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
}

export function TaskStatistics({
  total,
  pending,
  inProgress,
  completed,
}: TaskStatisticsProps) {
  const statistics = [
    { label: "Total Tasks", value: total },
    { label: "Pending", value: pending },
    { label: "In Progress", value: inProgress },
    { label: "Completed", value: completed },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {statistics.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <p className="text-sm text-slate-500">{item.label}</p>

          <p className="mt-2 text-3xl font-bold text-slate-900">{item.value}</p>
        </div>
      ))}
    </section>
  );
}
