import { loadTasks, saveTasks } from "./storage";
import { Task } from "./types";

export function addTask(title: string): Task {
  const tasks = loadTasks();
  const newTask: Task = {
    id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
    title,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  tasks.push(newTask);
  saveTasks(tasks);
  return newTask;
}

export function listTasks(): Task[] {
  return loadTasks();
}

export function markDone(id: number): Task | undefined {
  const tasks = loadTasks();
  const task = tasks.find((t) => t.id === id);
  if (!task) return undefined;
  task.status = "done";
  saveTasks(tasks);
  return task;
}

export function deleteTask(id: number): boolean {
  const tasks = loadTasks();
  const filtered = tasks.filter((t) => t.id !== id);
  if (filtered.length === tasks.length) return false;
  saveTasks(filtered);
  return true;
}