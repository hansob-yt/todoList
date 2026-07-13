import TaskColumn from "./TaskColumn";
import type { Task } from "../../types/task";
// import { useState } from "react";

const tasks: Task[] = [
  {
    id: 1,
    title: "Design Login Page",
    description: "Create login UI with Tailwind",
    priority: "high",
    dueDate: "2026-07-20",
    status: "todo",
  },
  {
    id: 2,
    title: "Connect API",
    description: "Fetch tasks from server",
    priority: "medium",
    dueDate: "2026-07-18",
    status: "in-progress",
  },
  {
    id: 3,
    title: "Deploy Project",
    description: "Deploy on Vercel",
    priority: "low",
    dueDate: "2026-07-15",
    status: "done",
  },
  {
    id: 4,
    title: "Create Modal",
    description: "Add task modal",
    priority: "high",
    dueDate: "2026-07-21",
    status: "todo",
  },
];

export default function TaskBoard() {
  return (
    <div className="grid grid-cols-3 gap-5">
      <TaskColumn title="To Do" status="todo" tasks={tasks} />

      <TaskColumn title="In Progress" status="in-progress" tasks={tasks} />

      <TaskColumn title="Done" status="done" tasks={tasks} />
    </div>
  );
}
