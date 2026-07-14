import type { TaskStatus } from "../types/task";

const statusOrder: TaskStatus[] = ["todo", "in-progress", "done"];

export function getNextStatus(currentStatus: TaskStatus): TaskStatus {
  const currentIndex = statusOrder.indexOf(currentStatus);

  return currentIndex === statusOrder.length - 1
    ? currentStatus
    : statusOrder[currentIndex + 1];
}

export function getPreviousStatus(currentStatus: TaskStatus): TaskStatus {
  const currentIndex = statusOrder.indexOf(currentStatus);

  return currentIndex === 0 ? currentStatus : statusOrder[currentIndex - 1];
}
