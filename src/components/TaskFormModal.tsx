import { useState, useEffect } from "react";
import { Modal, Button, Input, Textarea, Select } from "./ui";
import type { Task, TaskStatus, TaskPriority } from "../types/task";
import { validateTaskForm, statusLabels, priorityLabels } from "../utils/taskUtils";

interface TaskFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: TaskFormData) => void;
  task?: Task | null;
}

export interface TaskFormData {
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
}

const emptyForm: TaskFormData = {
  title: "",
  description: "",
  status: "todo",
  priority: "medium",
  dueDate: "",
};

export function TaskFormModal({ isOpen, onClose, onSubmit, task }: TaskFormModalProps) {
  const [form, setForm] = useState<TaskFormData>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isOpen) {
      if (task) {
        setForm({
          title: task.title,
          description: task.description || "",
          status: task.status,
          priority: task.priority,
          dueDate: task.dueDate || "",
        });
      } else {
        setForm(emptyForm);
      }
      setErrors({});
      setTouched({});
    }
  }, [isOpen, task]);

  function handleChange(field: keyof TaskFormData, value: string) {
    const updated = { ...form, [field]: value };
    setForm(updated);
    if (touched[field]) {
      setErrors(validateTaskForm(updated));
    }
  }

  function handleBlur(field: keyof TaskFormData) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateTaskForm(form));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validateTaskForm(form);
    setErrors(validationErrors);
    setTouched({ title: true, dueDate: true, description: true, status: true, priority: true });
    if (Object.keys(validationErrors).length > 0) return;
    onSubmit(form);
    onClose();
  }

  const validationErrors = validateTaskForm(form);
  const isInvalid = Object.keys(validationErrors).length > 0;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={task ? "Edit Task" : "Create Task"}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title"
          placeholder="Enter task title"
          value={form.title}
          onChange={(e) => handleChange("title", e.target.value)}
          onBlur={() => handleBlur("title")}
          error={touched.title ? errors.title : undefined}
          autoFocus
        />
        <Textarea
          label="Description"
          placeholder="Enter task description (optional)"
          value={form.description}
          onChange={(e) => handleChange("description", e.target.value)}
          rows={3}
        />
        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Status"
            value={form.status}
            onChange={(e) => handleChange("status", e.target.value)}
            options={[
              { value: "todo", label: statusLabels.todo },
              { value: "in_progress", label: statusLabels.in_progress },
              { value: "completed", label: statusLabels.completed },
            ]}
          />
          <Select
            label="Priority"
            value={form.priority}
            onChange={(e) => handleChange("priority", e.target.value)}
            options={[
              { value: "low", label: priorityLabels.low },
              { value: "medium", label: priorityLabels.medium },
              { value: "high", label: priorityLabels.high },
            ]}
          />
        </div>
        <Input
          label="Due Date"
          type="date"
          value={form.dueDate}
          onChange={(e) => handleChange("dueDate", e.target.value)}
          onBlur={() => handleBlur("dueDate")}
          error={touched.dueDate ? errors.dueDate : undefined}
        />
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={isInvalid}>
            {task ? "Save Changes" : "Add Task"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}