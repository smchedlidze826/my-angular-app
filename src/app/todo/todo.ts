import { Component, inject } from '@angular/core';
import { TodoStore } from '../store/todo-store';

@Component({
  selector: 'app-todo',
  standalone: true,
  templateUrl: './todo.html',
  styleUrls: ['./todo.css'],
})
export class TodoComponent {
  readonly store = inject(TodoStore);

  ngOnInit() {
    this.store.loadTodos();
  }

}