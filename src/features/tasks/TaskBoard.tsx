import { useState } from "react";
import { useTasks } from "../../hooks/useTasks";
import TaskColumn from "./TaskColumn";
import AddTaskModal from "./AddTaskModal";
import LoadingState from "../../components/LoadingState";
import ErrorState from "../../components/ErrorState";
import Button from "../../components/Button"; // ایمپورت دکمه اختصاصی شما
import { Plus, Inbox } from "lucide-react";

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

  const isBoardEmpty = filteredTasks.length === 0;

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6">
      {/* Control Header */}
      <div className="flex flex-col gap-3 pb-6 border-b border-gray-100 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row w-full sm:w-auto">
          <input
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none transition-all focus:border-gray-900 focus:ring-1 focus:ring-gray-900 w-full sm:w-64"
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none transition-all focus:border-gray-900 focus:ring-1 focus:ring-gray-900 w-full sm:w-40"
            value={priorityFilter}
            onChange={(e) =>
              setPriorityFilter(
                e.target.value as "all" | "low" | "medium" | "high",
              )
            }
          >
            <option value="all">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        {/* استفاده از کامپوننت دکمه سفارشی شما */}
        <Button variant="dark" onClick={() => setIsAddTaskOpen(true)}>
          <Plus size={18} aria-hidden="true" />
          New Task
        </Button>
      </div>

      {/* Error State Component */}
      {error && (
        <ErrorState message={error} onRetry={() => window.location.reload()} />
      )}

      {/* Main Board Area */}
      {loading ? (
        <LoadingState message="Loading tasks from server..." />
      ) : isBoardEmpty ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 p-6 text-gray-500 my-6">
          <Inbox size={40} className="text-gray-400" />
          <p className="text-sm font-medium">No tasks found.</p>
          {(search || priorityFilter !== "all") && (
            <button
              onClick={() => {
                setSearch("");
                setPriorityFilter("all");
              }}
              className="text-xs text-gray-900 underline font-semibold"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6 py-6">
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
      )}

      {/* Modals */}
      <AddTaskModal
        isOpen={isAddTaskOpen}
        onClose={() => setIsAddTaskOpen(false)}
        onAddTask={addTask}
      />
    </div>
  );
}
