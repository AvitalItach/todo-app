import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../services/todo.service';
import { TodoItem } from '../../models/todo-item';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})
export class TodoListComponent implements OnInit {
  todos: TodoItem[] = [];
  newTitle: string = '';
  errorMessage: string = '';

  constructor(private todoService: TodoService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos(): void {
    this.todoService.getAll().subscribe({
      next: (data) => {
        this.todos = data;
        this.cdr.detectChanges();
      },
      error: () => this.errorMessage = 'שגיאה בטעינת המשימות'
    });
  }

  addTodo(): void {
    if (!this.newTitle.trim()) return;

    this.todoService.create(this.newTitle).subscribe({
      next: (newItem) => {
        this.todos.push(newItem);
        this.newTitle = '';
        this.errorMessage = '';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMessage = err.error?.error || 'שגיאה ביצירת משימה';
      }
    });
  }

  toggleComplete(todo: TodoItem): void {
    this.todoService.update(todo.id, !todo.isCompleted).subscribe({
      next: () => {
        todo.isCompleted = !todo.isCompleted;
        this.cdr.detectChanges();
      },
      error: () => this.errorMessage = 'שגיאה בעדכון משימה'
    });
  }

  deleteTodo(id: number): void {
    this.todoService.delete(id).subscribe({
      next: () => {
        this.todos = this.todos.filter(t => t.id !== id);
        this.errorMessage = '';
        this.cdr.detectChanges();
      },
      error: () => this.errorMessage = 'שגיאה במחיקת משימה'
    });
  }
}