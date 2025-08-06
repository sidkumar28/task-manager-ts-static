// Task Management Logic
import { Task, TaskStatus, Priority, TaskFilter } from './types';

export class TaskManager {
  private tasks: Map<string, Task> = new Map();

  addTask(title: string, description: string, priority: Priority = Priority.MEDIUM, assignee?: string): Task {
    const task: Task = {
      id: this.generateId(),
      title,
      description,
      status: TaskStatus.TODO,
      priority,
      createdAt: new Date(),
      assignee
    };
    
    this.tasks.set(task.id, task);
    return task;
  }

  updateTaskStatus(taskId: string, status: TaskStatus): Task | null {
    const task = this.tasks.get(taskId);
    if (task) {
      task.status = status;
      return task;
    }
    return null;
  }

  deleteTask(taskId: string): boolean {
    return this.tasks.delete(taskId);
  }

  getTasksByStatus(status: TaskStatus): Task[] {
    return Array.from(this.tasks.values()).filter(task => task.status === status);
  }

  getAllTasks(): Task[] {
    return Array.from(this.tasks.values());
  }

  filterTasks(filter: TaskFilter): Task[] {
    return this.getAllTasks().filter(task => {
      if (filter.status && task.status !== filter.status) return false;
      if (filter.priority && task.priority !== filter.priority) return false;
      if (filter.assignee && task.assignee !== filter.assignee) return false;
      return true;
    });
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}