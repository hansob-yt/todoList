// import { Clock5, UserRoundPlus, Users } from "lucide-react";

import Button from "../../components/Button";
import type { Task, TaskStatus } from "../../types/task";
import { getNextStatus, getPreviousStatus } from "../../utility/taskStatus";

type TaskCardProps = {
  task: Task;
  moveTask: (id: number, status: TaskStatus) => void;
  deleteTask: (id: number) => void;
};

export default function TaskCard({
  task,
  moveTask,
  deleteTask,
}: TaskCardProps) {
  const { id, title, description, dueDate, priority } = task;

  return (
    <div className="relative rounded-2xl flex flex-col-reverse gap-3 cursor-default transition-all duration-300 overflow-hidden bg-gray-100 hover:-translate-y-0.5 hover:shadow-[0_4px_8px_0_#0000000D] shadow-[0_1px_2px_0_#0000000D] mb-8">
      <div className="relative group p-3">
        {/* contents */}
        <div id={id.toString()}></div>
        <div className="text-xl font-bold">{title}</div>
        <div className="text-lg">{description}</div>
        <div className="text-sm">{dueDate}</div>
        <div className="text-sm">{priority}</div>
        <div className="flex justify-between p-3">
          <Button
            background="blue"
            onClick={() => moveTask(task.id, getPreviousStatus(task.status))}
            disabled={task.status === "todo"}
          >
            Previous
          </Button>
          <Button background="red" onClick={() => deleteTask(task.id)}>
            Delete
          </Button>
          <Button
            background="blue"
            onClick={() => moveTask(task.id, getNextStatus(task.status))}
            disabled={task.status === "done"}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
