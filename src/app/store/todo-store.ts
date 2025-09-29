import { computed, inject } from '@angular/core';
import { withState, withMethods, signalStore, patchState, withHooks, withComputed } from '@ngrx/signals';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

export type TodosFilter = 'all' | 'pending' | 'completed';

export const TodoStore = signalStore(
  { providedIn: 'root' },
  withState({
    todos: [] as Todo[],
    filter: 'all' as TodosFilter,
  }),
  withMethods((store) => {
    const http = inject(HttpClient);
    return {
      loadTodos() {
        return http.get<Todo[]>('http://localhost:3000/api/todos').pipe(
          tap((todos) => patchState(store, { todos }))
        );
      },
      removeTodo(id: string): void {
        patchState(store, (state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        }));
      },
      toggleCompleted(id: string): void {
        patchState(store, (state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          ),
        }));
      },
      updateFilter(filter: TodosFilter): void {
        patchState(store, { filter });
      },
    };
  }),
  withHooks({
    onInit({ loadTodos }) {
      loadTodos().subscribe();
    },
  }),
  withComputed(({ todos }) => ({
    completedTodos: computed(() => todos().filter((todo: Todo) => {
      console.log('Filtering completed todos');
      return todo.completed;
    })),  
    pendingTodos: computed(() => todos().filter((todo: Todo) => {
      console.log('Filtering pending todos');
      return !todo.completed;
    })),
  })),
  withComputed(({ todos, filter, pendingTodos, completedTodos }) => ({
    filteredTodos: computed(() => {
      switch (filter()) {
        case 'all':
          return todos();
        case 'pending':
          return pendingTodos();
        case 'completed':
          return completedTodos();
      }
    }),
  }))
);
