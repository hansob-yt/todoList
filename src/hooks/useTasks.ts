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

  const addTask = (task: Omit<Task, "id">) => {
    setTasks((prevTasks) => {
      const nextId =
        prevTasks.length > 0
          ? Math.max(...prevTasks.map((prevTask) => prevTask.id)) + 1
          : 1;

      return [{ ...task, id: nextId }, ...prevTasks];
    });
  };

  const deleteTask = (id: number) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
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
    addTask,
    deleteTask,
  };
}
