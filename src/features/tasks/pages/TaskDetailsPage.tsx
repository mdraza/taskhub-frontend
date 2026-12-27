import { Link, useParams } from "react-router-dom";

import { useTask } from "../hooks/useTasks";
import { ApiError } from "../../../lib/api-error";

export function TaskDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const { data: task, isPending, isError, error, refetch } = useTask(id ?? "");

  if (!id) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-semibold">Invalid Task ID</h2>

        <Link to="/tasks" className="mt-4 inline-block text-blue-600">
          Back to Tasks
        </Link>
      </div>
    );
  }

  if (isPending) {
    return (
      <div className="p-6">
        <div className="h-8 w-1/3 animate-pulse rounded bg-gray-200" />
        <div className="mt-4 h-32 animate-pulse rounded bg-gray-200" />
      </div>
    );
  }

  if (isError) {
    const statusCode = error instanceof ApiError ? error.statusCode : undefined;

    const isNotFound = statusCode === 404;

    return (
      <div className="p-6">
        <h2 className="text-xl font-semibold text-red-600">
          {isNotFound ? "Task Not Found" : "Unable to Load Task"}
        </h2>

        <p className="mt-2 text-sm text-gray-600">{error.message}</p>

        {!isNotFound && (
          <button
            onClick={() => refetch()}
            className="mt-4 rounded bg-blue-600 px-4 py-2 text-white"
          >
            Retry
          </button>
        )}

        <Link to="/tasks" className="ml-4 text-blue-600">
          Back to Tasks
        </Link>
      </div>
    );
  }

  if (!task) {
    return <p className="p-6">Task not found.</p>;
  }

  return (
    <div className="mx-auto max-w-3xl p-6">
      <Link to="/tasks" className="text-sm font-medium text-blue-600">
        ← Back to Tasks
      </Link>

      <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="text-2xl font-bold text-gray-900">{task.title}</h1>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
              {task.priority}
            </span>
            <Link
              to={`/tasks/${task._id}/edit`}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Edit Task
            </Link>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-sm font-semibold text-gray-500">Description</h2>

          <p className="mt-2 text-gray-800">
            {task.description || "No description available"}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Status</p>
            <p className="mt-1 font-semibold capitalize">{task.status}</p>
          </div>

          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Priority</p>
            <p className="mt-1 font-semibold capitalize">{task.priority}</p>
          </div>

          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Created At</p>
            <p className="mt-1 font-medium">
              {new Date(task.createdAt).toLocaleString()}
            </p>
          </div>

          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Updated At</p>
            <p className="mt-1 font-medium">
              {new Date(task.updatedAt).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
