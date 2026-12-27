import axios from "axios";

import { ApiError } from "../lib/api-error";

function getString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

export function getApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }

  if (axios.isAxiosError(error)) {
    const statusCode = error.response?.status ?? 0;

    const responseData: unknown = error.response?.data;

    const data =
      typeof responseData === "object" && responseData !== null
        ? (responseData as Record<string, unknown>)
        : {};

    const nestedError =
      typeof data.error === "object" && data.error !== null
        ? (data.error as Record<string, unknown>)
        : {};

    const message =
      getString(data.message) ??
      getString(nestedError.message) ??
      (error.code === "ECONNABORTED"
        ? "Request timed out. Please try again."
        : error.response
          ? "Something went wrong."
          : "Unable to connect to the server.");

    return new ApiError(
      statusCode,
      message,
      getString(data.code) ?? getString(nestedError.code),
      data.details ?? nestedError.details,
      getString(data.requestId) ??
        getString(nestedError.requestId) ??
        getString(error.response?.headers["x-request-id"]),
    );
  }

  return new ApiError(0, "An unexpected error occurred.");
}
