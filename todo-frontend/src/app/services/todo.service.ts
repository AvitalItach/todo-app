import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TodoItem } from '../models/todo-item';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private apiUrl = 'http://localhost:5182/api/todos'; 

  constructor(private http: HttpClient) {} 

  // GET /api/todos
  getAll(): Observable<TodoItem[]> {
    return this.http.get<TodoItem[]>(this.apiUrl);
  }

  // POST /api/todos
  create(title: string): Observable<TodoItem> {
    return this.http.post<TodoItem>(this.apiUrl, { title });
  }

  // PUT /api/todos/{id}
  update(id: number, isCompleted: boolean): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, { isCompleted });
  }

  // DELETE /api/todos/{id}
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}