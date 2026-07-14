import { useState } from "react";
import Modal from "../../components/Modal";
import type { Task } from "../../types/task";
import Button from "../../components/Button";

type AddTaskModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onAddTask: (task: Omit<Task, "id">) => void;
};

export default function AddTaskModal({
  isOpen,
  onClose,
  onAddTask,
}: AddTaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Task["priority"]>("medium");
  const [dueDate, setDueDate] = useState("");

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setPriority("medium");
    setDueDate("");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      return;
    }

    onAddTask({
      title: trimmedTitle,
      description: description.trim() || undefined,
      priority,
      dueDate: dueDate || undefined,
      status: "todo",
    });

    handleClose();
  };

  return (
    <Modal isOpen={isOpen} title="Create task" onClose={handleClose}>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-gray-700">
            Title
          </span>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900 text-sm"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Add a task title"
            autoFocus
            required
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-gray-700">
            Description{" "}
            <span className="text-gray-400 text-xs">(Optional)</span>
          </span>
          <textarea
            className="min-h-24 w-full resize-y rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900 text-sm"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Optional details"
          />
        </label>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-gray-700">
              Priority
            </span>
            <select
              className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900 text-sm bg-white"
              value={priority}
              onChange={(event) =>
                setPriority(event.target.value as Task["priority"])
              }
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium text-gray-700">
              Due date <span className="text-gray-400 text-xs">(Optional)</span>
            </span>
            <input
              type="date"
              className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900 text-sm"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
            />
          </label>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 mt-6">
          <Button type="button" variant="outline" onClick={handleClose}>
            Cancel
          </Button>

          <Button type="submit" variant="dark">
            Create
          </Button>
        </div>
      </form>
    </Modal>
  );
}
