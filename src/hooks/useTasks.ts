import { useEffect, useState } from "react";
import { getTasks } from "../services/taskApi";
import type { Task } from "../types/task";
import type { TaskStatus } from "../types/task";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const moveTask = (id: number, newStatus: TaskStatus) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task,
      ),
    );
  };

  useEffect(() => {
    async function fetchTasks() {
      try {
        setLoading(true);

        const data = await getTasks();

        setTasks(data);
      } catch (err) {
        if (err instanceof Error) {
          console.error(err.message);
          setError(err.message);
        } else {
          console.error(err);
          setError("Something went wrong.");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, []);

  return {
    tasks,
    setTasks,
    loading,
    error,
    moveTask,
  };
}
