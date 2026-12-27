interface TaskErrorStateProps {
  message: string;
  onRetry: () => void;
  isRetrying?: boolean;
}

export function TaskErrorState({
  message,
  onRetry,
  isRetrying = false,
}: TaskErrorStateProps) {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
      <h2 className="font-semibold text-red-800">Unable to load tasks</h2>

      <p className="mt-2 text-sm text-red-700">{message}</p>

      <button
        type="button"
        onClick={onRetry}
        disabled={isRetrying}
        className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
      >
        {isRetrying ? "Retrying..." : "Try Again"}
      </button>
    </div>
  );
}
