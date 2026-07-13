import type { Task } from "../types/task";

const BASE_URL = "http://localhost:3001";

export async function getTasks(): Promise<Task[]> {
  const response = await fetch(`${BASE_URL}/tasks`);

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return response.json();
}
