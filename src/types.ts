// Task Management Types and Interfaces
export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  createdAt: Date;
  dueDate?: Date;
  assignee?: string;
}

export enum TaskStatus {
  TODO = 'todo',
  IN_PROGRESS = 'in-progress',
  DONE = 'done'
}

export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high'
}

export interface TaskFilter {
  status?: TaskStatus;
  priority?: Priority;
  assignee?: string;
}

export interface DragEvent {
  taskId: string;
  fromStatus: TaskStatus;
  toStatus: TaskStatus;
}