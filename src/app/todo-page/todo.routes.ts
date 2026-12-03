import { Routes } from '@angular/router';
import { TodoPage } from '../todo-page/todo-page';
import { WeekTodo } from '../week-todo/week-todo';

export const TODO_ROUTES: Routes = [
  { path: 'todo', component: TodoPage },
  { path: 'week-todo', component: WeekTodo },
];