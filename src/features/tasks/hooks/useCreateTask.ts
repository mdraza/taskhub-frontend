import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createTask } from "../api/task.api";
import { taskQueryKeys } from "./task-query-keys";

import type { CreateTaskInput } from "../types/task.types";

export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateTaskInput) => createTask(input),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: taskQueryKeys.lists(),
      });
    },
  });
}
