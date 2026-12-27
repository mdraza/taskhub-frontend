import { Link } from "react-router-dom";

import { CreateTaskForm } from "../components/CreateTaskForm";
import { useCreateTask } from "../hooks/useCreateTask";

import { ApiError } from "../../../lib/api-error";

export function CreateTaskPage() {
  const mutation = useCreateTask();

  const errorMessage =
    mutation.error instanceof ApiError
      ? mutation.error.message
      : mutation.error?.message;

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-6">
          <Link to="/tasks" className="text-sm text-blue-600 hover:underline">
            ← Back to Tasks
          </Link>

          <h1 className="mt-4 text-3xl font-bold text-slate-900">
            Create New Task
          </h1>

          <p className="mt-1 text-slate-500">
            Add a new task to your TaskHub workspace.
          </p>
        </div>

        {/* Success Message */}
        {mutation.isSuccess && (
          <div
            role="status"
            className="mb-5 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800"
          >
            Task created successfully!
          </div>
        )}

        {/* Error Message */}
        {mutation.isError && (
          <div
            role="alert"
            className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {errorMessage || "Unable to create task."}
          </div>
        )}

        {/* Form */}
        <CreateTaskForm
          key={mutation.data?._id ?? "new-task"}
          onSubmit={(values) => {
            mutation.mutate(values);
          }}
          isSubmitting={mutation.isPending}
        />
      </div>
    </main>
  );
}
