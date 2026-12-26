export type Status = 'pending' | 'in_progress' | 'done';
export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: Status;
  priority: Priority;
  created_at: string;
}

export interface NewTask {
  title: string;
  description?: string;
  status?: Status;
  priority: Priority;
}