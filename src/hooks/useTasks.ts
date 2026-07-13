import { useEffect, useState } from "react";
import { getTasks } from "../services/taskApi";
import type { Task } from "../types/task";
import type { TaskStatus } from "../types/task";
import { useLocalStorage } from "./useLocalStorage";

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);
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

        if (tasks.length === 0) {
          const data = await getTasks();
          setTasks(data);
        }
      } catch (err) {
        console.error(err);
        setError("Failed to fetch tasks.");
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, [setTasks, tasks.length]);

  return {
    tasks,
    setTasks,
    loading,
    error,
    moveTask,
  };
}
