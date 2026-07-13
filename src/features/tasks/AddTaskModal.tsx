import { useState } from "react";
import type { FormEvent } from "react";
import Modal from "../../components/Modal";
import type { Task } from "../../types/task";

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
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
            className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Add a task title"
            autoFocus
            required
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-gray-700">
            Description
          </span>
          <textarea
            className="min-h-24 w-full resize-y rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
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
              className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
              value={priority}
              onChange={(event) =>
                setPriority(event.target.value as Task["priority"])
              }
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium text-gray-700">
              Due date
            </span>
            <input
              type="date"
              className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
            />
          </label>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            className="rounded-md border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100"
            onClick={handleClose}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-md bg-gray-900 px-4 py-2 text-white hover:bg-gray-700"
          >
            Create
          </button>
        </div>
      </form>
    </Modal>
  );
}
