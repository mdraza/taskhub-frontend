import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  createTaskSchema,
  type CreateTaskFormValues,
} from "../schemas/task.schema";

interface CreateTaskFormProps {
  onSubmit: (values: CreateTaskFormValues) => void;
  isSubmitting: boolean;
}

export function CreateTaskForm({
  onSubmit,
  isSubmitting,
}: CreateTaskFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateTaskFormValues>({
    resolver: zodResolver(createTaskSchema),

    defaultValues: {
      title: "",
      description: "",
      priority: "medium",
    },
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      {/* Title */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Task Title
        </label>

        <input
          {...register("title")}
          type="text"
          placeholder="Enter task title"
          maxLength={100}
          disabled={isSubmitting}
          className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 disabled:bg-slate-100"
        />

        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Description
        </label>

        <textarea
          {...register("description")}
          placeholder="Enter task description"
          rows={4}
          maxLength={500}
          disabled={isSubmitting}
          className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 disabled:bg-slate-100"
        />

        {errors.description && (
          <p className="mt-1 text-sm text-red-600">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Priority */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Priority
        </label>

        <select
          {...register("priority")}
          disabled={isSubmitting}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 disabled:bg-slate-100"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        {errors.priority && (
          <p className="mt-1 text-sm text-red-600">{errors.priority.message}</p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg cursor-pointer bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Creating Task..." : "Create Task"}
      </button>
    </form>
  );
}
