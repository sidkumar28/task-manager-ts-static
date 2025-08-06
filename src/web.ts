// Task Management Web Interface
import { TaskManager } from './taskManager';
import { Task, TaskStatus, Priority } from './types';

class TaskBoardUI {
  private taskManager: TaskManager = new TaskManager();
  private draggedTask: string | null = null;

  constructor() {
    this.initializeEventListeners();
    this.loadSampleTasks();
    this.renderBoard();
  }

  private initializeEventListeners(): void {
    const addBtn = document.getElementById('addTaskBtn') as HTMLButtonElement;
    addBtn?.addEventListener('click', () => this.addTask());

    const priorityFilter = document.getElementById('priorityFilter') as HTMLSelectElement;
    priorityFilter?.addEventListener('change', () => this.renderBoard());
  }

  private addTask(): void {
    const titleInput = document.getElementById('taskTitle') as HTMLInputElement;
    const descInput = document.getElementById('taskDesc') as HTMLInputElement;
    const prioritySelect = document.getElementById('taskPriority') as HTMLSelectElement;
    const assigneeInput = document.getElementById('taskAssignee') as HTMLInputElement;

    if (!titleInput.value.trim()) return;

    this.taskManager.addTask(
      titleInput.value,
      descInput.value,
      prioritySelect.value as Priority,
      assigneeInput.value || undefined
    );

    titleInput.value = '';
    descInput.value = '';
    assigneeInput.value = '';
    this.renderBoard();
  }

  private renderBoard(): void {
    const priorityFilter = (document.getElementById('priorityFilter') as HTMLSelectElement)?.value;
    
    Object.values(TaskStatus).forEach(status => {
      const column = document.getElementById(`${status}-tasks`);
      if (!column) return;

      let tasks = this.taskManager.getTasksByStatus(status);
      
      if (priorityFilter && priorityFilter !== 'all') {
        tasks = tasks.filter(task => task.priority === priorityFilter);
      }

      column.innerHTML = tasks.map(task => this.createTaskHTML(task)).join('');
    });
  }

  private createTaskHTML(task: Task): string {
    const priorityColor = {
      [Priority.HIGH]: '#ff4757',
      [Priority.MEDIUM]: '#ffa502',
      [Priority.LOW]: '#2ed573'
    };

    return `
      <div class="task-card" draggable="true" data-task-id="${task.id}"
           ondragstart="taskBoard.handleDragStart(event)" 
           style="border-left: 4px solid ${priorityColor[task.priority]}">
        <div class="task-header">
          <h4>${task.title}</h4>
          <button onclick="taskBoard.deleteTask('${task.id}')" class="delete-btn">×</button>
        </div>
        <p>${task.description}</p>
        <div class="task-meta">
          <span class="priority ${task.priority}">${task.priority.toUpperCase()}</span>
          ${task.assignee ? `<span class="assignee">@${task.assignee}</span>` : ''}
        </div>
      </div>
    `;
  }

  handleDragStart(event: DragEvent): void {
    const target = event.target as HTMLElement;
    this.draggedTask = target.dataset.taskId || null;
    target.style.opacity = '0.5';
  }

  handleDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  handleDrop(event: DragEvent, status: TaskStatus): void {
    event.preventDefault();
    if (!this.draggedTask) return;

    this.taskManager.updateTaskStatus(this.draggedTask, status);
    this.draggedTask = null;
    this.renderBoard();
  }

  deleteTask(taskId: string): void {
    this.taskManager.deleteTask(taskId);
    this.renderBoard();
  }

  private loadSampleTasks(): void {
    this.taskManager.addTask('Design Homepage', 'Create wireframes and mockups', Priority.HIGH, 'Alice');
    this.taskManager.addTask('Setup Database', 'Configure PostgreSQL database', Priority.MEDIUM, 'Bob');
    this.taskManager.addTask('Write Tests', 'Unit tests for user module', Priority.LOW, 'Charlie');
  }
}

declare global {
  interface Window {
    taskBoard: TaskBoardUI;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.taskBoard = new TaskBoardUI();
});