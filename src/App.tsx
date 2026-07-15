import { useRef } from "react";
import { useTasks, useModal, useToast, useDarkMode } from "./hooks";
import { DashboardStats } from "./components/DashboardStats";
import { TaskCard } from "./components/TaskCard";
import { TaskFormModal } from "./components/TaskFormModal";
import type { TaskFormData } from "./components/TaskFormModal";
import { ToastContainer } from "./components/ToastContainer";
import { Button } from "./components/ui";
import type { Task } from "./types/task";

export default function App() {
  const {
    tasks,
    isLoading,
    addTask,
    editTask,
    deleteTask,
    toggleComplete,
    stats,
    setTasks,
  } = useTasks();

  const createModal = useModal();
  const editModal = useModal<Task>();
  const { toasts, addToast, removeToast } = useToast();
  const { isDark, toggle: toggleDark } = useDarkMode();
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleCreate(data: TaskFormData) {
    addTask(data.title, data.description, data.status, data.priority, data.dueDate || undefined);
    addToast("Task created successfully", "success");
  }

  function handleEdit(data: TaskFormData) {
    if (!editModal.data) return;
    editTask(editModal.data.id, {
      title: data.title,
      description: data.description || undefined,
      status: data.status,
      priority: data.priority,
      dueDate: data.dueDate || undefined,
    });
    addToast("Task updated successfully", "success");
  }

  function handleDelete(id: string) {
    deleteTask(id);
    addToast("Task deleted", "info");
  }

  function handleToggleComplete(id: string) {
    toggleComplete(id);
    const task = tasks.find((t) => t.id === id);
    if (task) {
      addToast(task.status === "completed" ? "Task marked incomplete" : "Task completed!", "success");
    }
  }

  function handleExport() {
    const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `opencode-tasks-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    addToast("Tasks exported as JSON", "success");
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (Array.isArray(imported)) {
          setTasks(imported as Task[]);
          addToast(`${imported.length} tasks imported`, "success");
        }
      } catch {
        addToast("Invalid JSON file", "error");
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 transition-colors">
        <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">OpenCode Task Board</h1>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500 dark:text-gray-400">{tasks.length} task{tasks.length !== 1 ? "s" : ""}</span>
              <button
                type="button"
                onClick={toggleDark}
                className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              >
                {isDark ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <DashboardStats stats={stats} />

        <div className="mt-8">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Tasks</h2>
            <div className="flex items-center gap-2">
              <Button onClick={handleExport} variant="secondary" size="sm">
                Export
              </Button>
              <Button onClick={() => fileInputRef.current?.click()} variant="secondary" size="sm">
                Import
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
                aria-label="Import tasks from JSON"
              />
              <Button onClick={() => createModal.open()} size="sm">
                Add Task
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-600 border-t-transparent" />
            </div>
          ) : tasks.length > 0 ? (
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={editModal.open}
                onDelete={handleDelete}
                onToggleComplete={handleToggleComplete}
              />
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                No tasks yet. Create your first task to get started!
              </p>
              <Button onClick={() => createModal.open()} variant="secondary" className="mt-4">
                Create Task
              </Button>
            </div>
          )}
        </div>
      </main>

      <TaskFormModal
        isOpen={createModal.isOpen}
        onClose={createModal.close}
        onSubmit={handleCreate}
      />

      <TaskFormModal
        isOpen={editModal.isOpen}
        onClose={editModal.close}
        onSubmit={handleEdit}
        task={editModal.data}
      />

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}