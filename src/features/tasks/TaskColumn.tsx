import TaskCard from "./TaskCard";
import type { Task } from "../../types/task";
import type { TaskStatus } from "../../types/task";

type TaskColumnProps = {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  moveTask: (id: number, status: TaskStatus) => void;
  deleteTask: (id: number) => void;
};

export default function TaskColumn({
  title,
  status,
  tasks,
  moveTask,
  deleteTask,
}: TaskColumnProps) {
  const filteredTasks = tasks.filter((task) => task.status === status);
  return (
    <div className="">
      <div className="font-bold text-2xl pb-5">{title}</div>
      <div className="">
        {filteredTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            moveTask={moveTask}
            deleteTask={deleteTask}
          />
        ))}
      </div>
    </div>
  );
}
