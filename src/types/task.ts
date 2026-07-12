type Task = {
  id: number;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  dueDate: string;
  status: "todo" | "in-progress" | "done";
};
