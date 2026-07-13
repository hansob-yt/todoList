// import { Clock5, UserRoundPlus, Users } from "lucide-react";

import type { Task } from "../../types/task";

type TaskCardProps = {
  task: Task;
};

export default function TaskCard({ task }: TaskCardProps) {
  const { id, title, description, dueDate } = task;

  return (
    <div className="relative rounded-2xl flex flex-col-reverse gap-3 cursor-default transition-all duration-300 overflow-hidden bg-white hover:-translate-y-0.5 hover:shadow-[0_4px_8px_0_#0000000D] shadow-[0_1px_2px_0_#0000000D]">
      <div className="relative group">
        {/* contents */}
        <div id={id.toString()}></div>
        <div className="text-xl font-bold">{title}</div>
        <div className="text-lg">{description}</div>
        <div className="text-sm">{dueDate}</div>
      </div>
    </div>
  );
}
