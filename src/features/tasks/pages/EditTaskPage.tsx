import { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { useTask } from "../hooks/useTasks";
import { useUpdateTask } from "../hooks/useUpdateTask";

import { UpdateTaskForm } from "../components/UpdateTaskForm";

import type { UpdateTaskFormValues } from "../schemas/update-task.schema";

import { ApiError } from "../../../lib/api-error";

export function EditTaskPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: task, isPending, isError, error, refetch } = useTask(id ?? "");

  const updateMutation = useUpdateTask();

  const initialValues = useMemo<UpdateTaskFormValues | undefined>(() => {
    if (!task) return undefined;

    return {
      title: task.title,
      description: task.description ?? "",
      priority: task.priority,
      status: task.status,
    };
  }, [task]);

  if (!id) {
    return <p className="p-6">Invalid Task ID.</p>;
  }

  if (isPending) {
    return <p className="p-6">Loading task details...</p>;
  }

  if (isError) {
    const isNotFound = error instanceof ApiError && error.statusCode === 404;

    return (
      <div className="p-6">
        <h2 className="font-semibold text-red-600">
          {isNotFound ? "Task Not Found" : "Unable to Load Task"}
        </h2>

        <p className="mt-2 text-sm text-gray-600">{error.message}</p>

        {!isNotFound && (
          <button
            onClick={() => refetch()}
            className="mt-3 rounded bg-blue-600 px-4 py-2 text-white"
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

  if (!task || !initialValues) {
    return <p className="p-6">Task not found.</p>;
  }

  const handleUpdate = (values: UpdateTaskFormValues) => {
    const payload = {
      title: values.title ?? task.title,
      description: values.description ?? task.description ?? "",
      priority: values.priority ?? task.priority,
      status: values.status ?? task.status,
    };

    console.log("Form Values:", values);
    console.log("Update Payload:", payload);

    updateMutation.mutate(
      {
        id,
        input: payload,
      },
      {
        onSuccess: () => {
          navigate(`/tasks/${id}`);
        },
      },
    );
  };

  return (
    <div className="mx-auto max-w-3xl p-6">
      <Link to={`/tasks/${id}`} className="text-sm font-medium text-blue-600">
        ← Back to Task Details
      </Link>

      <h1 className="mb-6 mt-5 text-2xl font-bold">Edit Task</h1>

      {updateMutation.isError && (
        <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {updateMutation.error.message}
        </div>
      )}

      <UpdateTaskForm
        initialValues={initialValues}
        onSubmit={handleUpdate}
        isSubmitting={updateMutation.isPending}
      />
    </div>
  );
}
