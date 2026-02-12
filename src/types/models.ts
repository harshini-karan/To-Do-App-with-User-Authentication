export type Priority = 'high' | 'medium' | 'low';

export interface User {
  email: string;
  password: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  dueAt: string;
  priority: Priority;
  completed: boolean;
  category?: string;
}
