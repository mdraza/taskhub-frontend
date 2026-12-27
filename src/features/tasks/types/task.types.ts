export type TaskStatus = "pending" | "in-progress" | "completed";

export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  _id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: string;
  updatedAt: string;
}

export interface GetTasksResponse {
  count: number;
  tasks: Task[];
}

export interface CreateTaskInput {
  title: string;
  description: string;
  priority: TaskPriority;
}
