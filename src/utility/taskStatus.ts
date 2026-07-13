import type { TaskStatus } from "../types/task";

const statusOrder: TaskStatus[] = ["todo", "in-progress", "done"];

export function getNextStatus(currentStatus: TaskStatus): TaskStatus {
  const currentIndex = statusOrder.indexOf(currentStatus);

  if (currentIndex === statusOrder.length - 1) {
    return currentStatus;
  }

  return statusOrder[currentIndex + 1];
}

export function getPreviousStatus(currentStatus: TaskStatus): TaskStatus {
  const currentIndex = statusOrder.indexOf(currentStatus);

  if (currentIndex === 0) {
    return currentStatus;
  }

  return statusOrder[currentIndex - 1];
}
