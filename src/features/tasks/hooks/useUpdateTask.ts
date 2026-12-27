import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateTask } from "../api/task.api";
import type { UpdateTaskInput } from "../api/task.api";
import { taskQueryKeys } from "./task-query-keys";

interface UpdateTaskVariables {
  id: string;
  input: UpdateTaskInput;
}

export function useUpdateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: UpdateTaskVariables) => updateTask(id, input),

    onSuccess: async (updatedTask) => {
      // Update the individual task cache immediately.
      queryClient.setQueryData(
        taskQueryKeys.detail(updatedTask._id),
        updatedTask,
      );

      // Refresh task list data.
      await queryClient.invalidateQueries({
        queryKey: taskQueryKeys.lists(),
      });
    },
  });
}
