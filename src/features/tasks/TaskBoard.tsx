import TaskColumn from "./TaskColumn";
import { useTasks } from "../../hooks/useTasks";
import { useState } from "react";
import AddTaskModal from "./AddTaskModal";
import { Plus } from "lucide-react";

export default function TaskBoard() {
  const { tasks, loading, error, moveTask, addTask, deleteTask } = useTasks();
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [priorityFilter, setPriorityFilter] = useState<
    "all" | "low" | "medium" | "high"
  >("all");
  const [search, setSearch] = useState("");
  const filteredTasks = tasks.filter((task) => {
    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;

    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesPriority && matchesSearch;
  });

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }
  return (
    <>
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row">
          <select
            className="rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
            value={priorityFilter}
            onChange={(e) =>
              setPriorityFilter(
                e.target.value as "all" | "low" | "medium" | "high",
              )
            }
          >
            <option value="all">All</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <input
            className="rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
            type="text"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-gray-900 px-4 py-2 text-white hover:bg-gray-700"
          onClick={() => setIsAddTaskOpen(true)}
        >
          <Plus size={18} aria-hidden="true" />
          New task
        </button>
      </div>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5 p-4">
        <TaskColumn
          title="To Do"
          status="todo"
          tasks={filteredTasks}
          moveTask={moveTask}
          deleteTask={deleteTask}
        />

        <TaskColumn
          title="In Progress"
          status="in-progress"
          tasks={filteredTasks}
          moveTask={moveTask}
          deleteTask={deleteTask}
        />

        <TaskColumn
          title="Done"
          status="done"
          tasks={filteredTasks}
          moveTask={moveTask}
          deleteTask={deleteTask}
        />
      </div>
      <AddTaskModal
        isOpen={isAddTaskOpen}
        onClose={() => setIsAddTaskOpen(false)}
        onAddTask={addTask}
      />
    </>
  );
}
