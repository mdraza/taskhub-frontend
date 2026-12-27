import { useEffect } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  updateTaskSchema,
  type UpdateTaskFormValues,
} from "../schemas/update-task.schema";

interface UpdateTaskFormProps {
  initialValues: UpdateTaskFormValues;
  onSubmit: (values: UpdateTaskFormValues) => void;
  isSubmitting: boolean;
}

export function UpdateTaskForm({
  initialValues,
  onSubmit,
  isSubmitting,
}: UpdateTaskFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateTaskFormValues>({
    resolver: zodResolver(updateTaskSchema),
    defaultValues: initialValues,
  });

  // Update form values when task data becomes available.
  useEffect(() => {
    reset(initialValues);
  }, [initialValues, reset]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
    >
      <div>
        <label className="mb-2 block text-sm font-medium">Task Title</label>

        <input
          {...register("title")}
          className="w-full rounded-lg border border-gray-300 px-3 py-2"
          placeholder="Enter task title"
        />

        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">Description</label>

        <textarea
          {...register("description")}
          rows={4}
          className="w-full rounded-lg border border-gray-300 px-3 py-2"
          placeholder="Enter description"
        />

        {errors.description && (
          <p className="mt-1 text-sm text-red-600">
            {errors.description.message}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">Priority</label>

        <select
          {...register("priority")}
          className="w-full rounded-lg border border-gray-300 px-3 py-2"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">Status</label>

        <select
          {...register("status")}
          className="w-full rounded-lg border border-gray-300 px-3 py-2"
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-lg cursor-pointer bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? "Updating..." : "Update Task"}
      </button>
    </form>
  );
}
