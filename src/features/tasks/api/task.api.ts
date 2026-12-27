import { apiClient } from "../../../lib/axios";

import type { ApiResponse } from "../types/api.types";
import type {
  CreateTaskInput,
  GetTasksResponse,
  Task,
} from "../types/task.types";

export interface UpdateTaskInput {
  title: string;
  description: string;
  priority: Task["priority"];
  status: Task["status"];
}

export async function getTasks(): Promise<Task[]> {
  const response = await apiClient.get<ApiResponse<GetTasksResponse>>("/tasks"); // Log the entire response data for debugging

  return response.data?.data?.tasks || [];
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  const response = await apiClient.post<ApiResponse<Task>>("/tasks", input);

  return response.data?.data;
}

export async function getTaskById(id: string): Promise<Task> {
  const response = await apiClient.get<ApiResponse<Task>>(`/tasks/${id}`);

  return response.data.data;
}

// export async function updateTask(
//   id: string,
//   input: UpdateTaskInput,
// ): Promise<Task> {
//   const response = await apiClient.patch<ApiResponse<Task>>(
//     `/tasks/${id}`,
//     input,
//   );

//   return response.data.data;
// }

export async function updateTask(
  id: string,
  input: UpdateTaskInput,
): Promise<Task> {
  console.log("Task ID:", id);
  console.log("Update Payload:", input);

  try {
    const response = await apiClient.patch<ApiResponse<Task>>(
      `/tasks/${id}`,
      input,
    );

    return response.data.data;
  } catch (error) {
    if (error instanceof Error) {
      console.error("Update Task Error:", error);
    }

    throw error;
  }
}
