import { z } from "zod";

export const createTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title cannot exceed 100 characters"),

  description: z
    .string()
    .trim()
    .max(500, "Description cannot exceed 500 characters"),

  priority: z.enum(["low", "medium", "high"], {
    error: "Please select a valid priority",
  }),
});

export type CreateTaskFormValues = z.infer<typeof createTaskSchema>;
