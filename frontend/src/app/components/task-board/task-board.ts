import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Priority, Status, Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-board',
  imports: [FormsModule],
  templateUrl: './task-board.html',
  styleUrl: './task-board.css',
})
export class TaskBoard implements OnInit {
  private service = inject(TaskService);

  tasks = signal<Task[]>([]);
  search = signal('');
  priorityFilter = signal('');
  error = signal('');

  newTitle = '';
  newDescription = '';
  newPriority: Priority = 'medium';

  columns: { status: Status; label: string }[] = [
    { status: 'pending', label: 'A fazer' },
    { status: 'in_progress', label: 'Em andamento' },
    { status: 'done', label: 'Concluída' },
  ];

  priorityLabel: Record<Priority, string> = {
    low: 'Baixa',
    medium: 'Média',
    high: 'Alta',
  };

  filtered = computed(() => {
    const text = this.search().trim().toLowerCase();
    const priority = this.priorityFilter();
    return this.tasks().filter(
      (t) =>
        (!priority || t.priority === priority) &&
        (!text ||
          t.title.toLowerCase().includes(text) ||
          (t.description ?? '').toLowerCase().includes(text)),
    );
  });

  byStatus(status: Status): Task[] {
    return this.filtered().filter((t) => t.status === status);
  }

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.list().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.error.set('');
      },
      error: () => this.error.set('Não foi possível carregar as tarefas. A API está rodando?'),
    });
  }

  add() {
    const title = this.newTitle.trim();
    if (!title) return;

    this.service
      .create({
        title,
        description: this.newDescription.trim() || undefined,
        priority: this.newPriority,
      })
      .subscribe({
        next: (created) => {
          this.tasks.update((list) => [...list, created]);
          this.newTitle = '';
          this.newDescription = '';
          this.newPriority = 'medium';
        },
        error: () => this.error.set('Erro ao criar a tarefa.'),
      });
  }

  move(task: Task, status: Status) {
    this.service.update(task.id, { status }).subscribe({
      next: (updated) =>
        this.tasks.update((list) => list.map((t) => (t.id === updated.id ? updated : t))),
      error: () => this.error.set('Erro ao atualizar a tarefa.'),
    });
  }

  remove(task: Task) {
    this.service.remove(task.id).subscribe({
      next: () => this.tasks.update((list) => list.filter((t) => t.id !== task.id)),
      error: () => this.error.set('Erro ao excluir a tarefa.'),
    });
  }
}