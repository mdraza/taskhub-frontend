import { useQuery } from "@tanstack/react-query";

import { getTaskById, getTasks } from "../api/task.api";
import { taskQueryKeys } from "./task-query-keys";

export function useTasks() {
  return useQuery({
    queryKey: taskQueryKeys.lists(),
    queryFn: getTasks,
  });
}

export function useTask(id: string) {
  return useQuery({
    queryKey: taskQueryKeys.detail(id),
    queryFn: () => getTaskById(id),
    enabled: Boolean(id),
  });
}
