import TaskColumn from "./TaskColumn";
import { useTasks } from "../../hooks/useTasks";

export default function TaskBoard() {
  const { tasks, loading, error, moveTask } = useTasks();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }
  return (
    <div className="grid grid-cols-3 gap-5 p-4">
      <TaskColumn
        title="To Do"
        status="todo"
        tasks={tasks}
        moveTask={moveTask}
      />

      <TaskColumn
        title="In Progress"
        status="in-progress"
        tasks={tasks}
        moveTask={moveTask}
      />

      <TaskColumn
        title="Done"
        status="done"
        tasks={tasks}
        moveTask={moveTask}
      />
    </div>
  );
}
