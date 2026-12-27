import { z } from "zod";

export const updateTaskSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Title must be at least 3 characters")
      .max(100, "Title cannot exceed 100 characters"),

    description: z
      .string()
      .trim()
      .max(500, "Description cannot exceed 500 characters"),

    priority: z.enum(["low", "medium", "high"]),

    status: z.enum(["pending", "in-progress", "completed"]),
  })
  .partial();

export type UpdateTaskFormValues = z.infer<typeof updateTaskSchema>;
