import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { useTasks } from "../hooks/useTasks";

import type { TaskStatus } from "../types/task.types";

import { TaskCard } from "../components/TaskCard";
import { TaskListSkeleton } from "../components/TaskListSkeleton";
import { TaskErrorState } from "../components/TaskErrorState";
import { TaskEmptyState } from "../components/TaskEmptyState";
import { TaskStatistics } from "../components/TaskStatistics";

type StatusFilter = TaskStatus | "all";

export function DashboardPage() {
  const { data, isPending, isError, error, refetch, isFetching } = useTasks();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  const tasks = useMemo(() => data ?? [], [data]);

  console.log(
    "tasks-filter",
    tasks.filter((task) => task.status === "pending"),
  );

  // Dashboard statistics
  const statistics = useMemo(() => {
    return {
      total: tasks.length,

      pending: tasks.filter((task) => task.status === "pending").length,

      inProgress: tasks.filter((task) => task.status === "in-progress").length,

      completed: tasks.filter((task) => task.status === "completed").length,
    };
  }, [tasks]);

  // Search and filter
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        (task.description ?? "").toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || task.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [tasks, search, statusFilter]);

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">TaskHub</h1>
            <p className="mt-1 text-slate-500">
              Manage your tasks efficiently.
            </p>
          </div>

          <Link
            to="/tasks/create"
            className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 cursor-pointer"
          >
            + Create Task
          </Link>
        </header>

        {/* Loading */}
        {isPending && <TaskListSkeleton />}

        {/* Error */}
        {isError && (
          <TaskErrorState
            message={error.message}
            onRetry={() => {
              void refetch();
            }}
            isRetrying={isFetching}
          />
        )}

        {/* Success */}
        {!isPending && !isError && (
          <>
            {/* Statistics */}
            <TaskStatistics {...statistics} />

            {/* Search and Filter */}
            <section className="my-8 flex flex-col gap-3 sm:flex-row">
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search tasks..."
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              />

              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value as StatusFilter)
                }
                className="rounded-lg border border-slate-300 bg-white px-4 py-3"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </section>

            {/* Task List */}
            <section>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-slate-900">
                  Your Tasks
                </h2>

                <span className="text-sm text-slate-500">
                  {filteredTasks.length} tasks
                </span>
              </div>

              {filteredTasks.length === 0 ? (
                <TaskEmptyState />
              ) : (
                <div className="space-y-4">
                  {filteredTasks.map((task) => (
                    <TaskCard key={task._id} task={task} />
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
