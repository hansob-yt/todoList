import TaskColumn from "./TaskColumn";
import { useTasks } from "../../hooks/useTasks";
import { useState } from "react";

export default function TaskBoard() {
  const { tasks, loading, error, moveTask } = useTasks();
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
      <select
        value={priorityFilter}
        onChange={(e) =>
          setPriorityFilter(e.target.value as "all" | "low" | "medium" | "high")
        }
      >
        <option value="all">All</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <input
        type="text"
        placeholder="Search by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5 p-4">
        <TaskColumn
          title="To Do"
          status="todo"
          tasks={filteredTasks}
          moveTask={moveTask}
        />

        <TaskColumn
          title="In Progress"
          status="in-progress"
          tasks={filteredTasks}
          moveTask={moveTask}
        />

        <TaskColumn
          title="Done"
          status="done"
          tasks={filteredTasks}
          moveTask={moveTask}
        />
      </div>
    </>
  );
}
