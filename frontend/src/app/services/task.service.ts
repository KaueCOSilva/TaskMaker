import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NewTask, Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/tasks';

  list(): Observable<Task[]> {
    return this.http.get<Task[]>(this.url);
  }

  create(task: NewTask): Observable<Task> {
    return this.http.post<Task>(this.url, task);
  }

  update(id: number, changes: Partial<NewTask>): Observable<Task> {
    return this.http.patch<Task>(`${this.url}/${id}`, changes);
  }

  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}