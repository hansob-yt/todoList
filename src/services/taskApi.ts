import type { Task } from "../types/task";
import type { MockApiTask } from "../types/task";

export async function getTasks(): Promise<Task[]> {
  const response = await fetch(
    "https://6a54c612e49d9eb2cc551f7a.mockapi.io/todoApp",
  );

  if (!response.ok) {
    throw new Error("Error connecting to server, please try again");
  }

  const data = await response.json();

  return data.map((item: MockApiTask) => {
    const status = ["todo", "in-progress", "done"].includes(item.status)
      ? item.status
      : "todo";

    const priority = ["low", "medium", "high"].includes(item.priority)
      ? item.priority
      : "medium";

    return {
      id: Number(item.id),
      title: item.title || "No title",
      description: item.description || "No Description",
      priority: priority,
      status: status,
      dueDate: item.dueDate || new Date().toISOString().split("T")[0],
    };
  });
}
