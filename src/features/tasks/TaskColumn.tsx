import TaskCard from "./TaskCard";

export default function TaskColumn() {
  return (
    <div className="grid grid-cols-3">
      <TaskCard />
      <TaskCard />
      <TaskCard />
    </div>
  );
}
