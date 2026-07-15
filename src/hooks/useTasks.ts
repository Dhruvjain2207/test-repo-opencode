import { useState, useEffect, useCallback } from "react";
import type { Task, DashboardStats, TaskStatus, TaskPriority } from "../types/task";
import { loadTasks, saveTasks, createTask, updateTask, getDashboardStats } from "../utils/taskUtils";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loaded = loadTasks();
    setTasks(loaded);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      saveTasks(tasks);
    }
  }, [tasks, isLoading]);

  const addTask = useCallback((
    title: string,
    description: string,
    status: TaskStatus,
    priority: TaskPriority,
    dueDate?: string
  ) => {
    const newTask = createTask(title, description, status, priority, dueDate);
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  }, []);

  const editTask = useCallback((id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? updateTask(task, updates) : task
      )
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const toggleComplete = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? updateTask(task, { status: task.status === "completed" ? "todo" : "completed" })
          : task
      )
    );
  }, []);

  const stats: DashboardStats = getDashboardStats(tasks);

  return {
    tasks,
    setTasks,
    isLoading,
    addTask,
    editTask,
    deleteTask,
    toggleComplete,
    stats,
  };
}