import { Link } from "react-router-dom";

import type { Task } from "../types/task.types";

import { TaskStatusBadge } from "./TaskStatusBadge";
import { TaskPriorityBadge } from "./TaskPriorityBadge";

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  return (
    <Link
      to={`/tasks/${task._id}`}
      className="block rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-blue-300 hover:shadow-md"
    >
      <article>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              {task.title}
            </h3>

            {task.description && (
              <p className="mt-2 text-sm text-slate-500">{task.description}</p>
            )}
          </div>

          <TaskStatusBadge status={task.status} />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <TaskPriorityBadge priority={task.priority} />

          <span className="text-xs text-slate-400">
            Created: {new Date(task.createdAt).toLocaleDateString()}
          </span>
        </div>
      </article>
    </Link>
  );
}
