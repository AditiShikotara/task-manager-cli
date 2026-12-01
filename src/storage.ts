import fs from "fs";
import { Task } from "./types";

const FILE_PATH = "./tasks.json";

export function loadTasks(): Task[] {
  if (!fs.existsSync(FILE_PATH)) {
    return [];
  }

  const data = fs.readFileSync(FILE_PATH, "utf-8").trim();
  if (data === "") {
    return [];
  }

  return JSON.parse(data) as Task[];
}

export function saveTasks(tasks: Task[]): void {
  fs.writeFileSync(FILE_PATH, JSON.stringify(tasks, null, 2));
}