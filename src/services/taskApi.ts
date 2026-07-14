import type { Task } from "../types/task";

const API_URL = "https://6a54c612e49d9eb2cc551f7a.mockapi.io/todoApp";

interface MockApiTask {
  id: string;
  title?: string;
  description?: string;
  status?: string;
  priority?: string;
  dueDate?: string;
}

function mapToLocalTask(item: MockApiTask): Task {
  const status =
    item.status && ["todo", "in-progress", "done"].includes(item.status)
      ? (item.status as Task["status"])
      : "todo";

  const priority =
    item.priority && ["low", "medium", "high"].includes(item.priority)
      ? (item.priority as Task["priority"])
      : "medium";

  return {
    id: Number(item.id),
    title: item.title || "Untitled",
    description: item.description || "",
    priority: priority,
    status: status,
    dueDate: item.dueDate || new Date().toISOString().split("T")[0],
  };
}

// get method
export async function getTasks(): Promise<Task[]> {
  const response = await fetch(API_URL, {
    method: "GET",
  });
  if (!response.ok) throw new Error("Failed to fetch tasks from server.");
  const data: MockApiTask[] = await response.json();
  return data.map(mapToLocalTask);
}

// post method
export async function createTask(task: Omit<Task, "id">): Promise<Task> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  if (!response.ok) throw new Error("Failed to create task on server.");
  const data: MockApiTask = await response.json();
  return mapToLocalTask(data);
}

// update method
export async function updateTask(
  id: number,
  updates: Partial<Task>,
): Promise<Task> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  if (!response.ok) throw new Error(`Failed to update task #${id} on server.`);
  const data: MockApiTask = await response.json();
  return mapToLocalTask(data);
}

// delete method
export async function deleteTaskFromServer(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok)
    throw new Error(`Failed to delete task #${id} from server.`);
}
