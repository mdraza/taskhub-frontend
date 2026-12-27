import type { ApiResponse } from "../features/tasks/types/api.types";

export function extractData<T>(response: ApiResponse<T>): T {
  return response.data;
}
