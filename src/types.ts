export type Status = "pending" | "done";

export interface Task {
  id: number;
  title: string;
  status: Status;
  createdAt: string;
}

