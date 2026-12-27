import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { DashboardPage } from "../features/tasks/pages/DashboardPage";
import { CreateTaskPage } from "../features/tasks/pages/CreateTaskPage";
import { TaskDetailsPage } from "../features/tasks/pages/TaskDetailsPage";
import { EditTaskPage } from "../features/tasks/pages/EditTaskPage";

// Inside Routes:
{
  /* <Route path="/tasks/:id" element={<TaskDetailsPage />} />; */
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/tasks" replace />} />

        <Route path="/tasks" element={<DashboardPage />} />

        <Route path="/tasks/create" element={<CreateTaskPage />} />

        <Route path="/tasks/:id/edit" element={<EditTaskPage />} />

        <Route path="/tasks/:id" element={<TaskDetailsPage />} />
      </Routes>
    </BrowserRouter>
  );
}
