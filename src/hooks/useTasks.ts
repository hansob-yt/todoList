import { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTaskFromServer,
} from "../services/taskApi";
import type { Task, TaskStatus } from "../types/task";
import { useLocalStorage } from "./useLocalStorage";

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // move status
  const moveTask = async (id: number, newStatus: TaskStatus) => {
    try {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === id ? { ...task, status: newStatus } : task,
        ),
      );
      await updateTask(id, { status: newStatus });
    } catch (err) {
      console.error(err);
      setError("Failed to update task status on the server.");
    }
  };

  // add task
  const addTask = async (newTaskData: Omit<Task, "id">) => {
    try {
      setLoading(true);
      setError("");

      const createdTask = await createTask(newTaskData);

      setTasks((prevTasks) => [createdTask, ...prevTasks]);
    } catch (err) {
      console.error(err);
      setError("Failed to add new task to the server.");
    } finally {
      setLoading(false);
    }
  };

  // delete task
  const deleteTask = async (id: number) => {
    try {
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));

      await deleteTaskFromServer(id);
    } catch (err) {
      console.error(err);
      setError("Failed to delete task from the server.");
    }
  };

  // first loading
  useEffect(() => {
    async function fetchTasks() {
      // if preload?
      if (tasks.length > 0) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");
        const data = await getTasks();
        setTasks(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load tasks. Please check your connection.");
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
