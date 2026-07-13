import TaskCard from "./TaskCard";
import type { Task } from "../../types/task";
import type { TaskStatus } from "../../types/task";

type TaskColumnProps = {
  title: string;
  status: TaskStatus;
  tasks: Task[];
};

export default function TaskColumn({ title, status, tasks }: TaskColumnProps) {
  const filteredTasks = tasks.filter((task) => task.status === status);
  return (
    <div>
      <h2>{title}</h2>

      {filteredTasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}
