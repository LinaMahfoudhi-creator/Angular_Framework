import { Routes } from '@angular/router';
import { TodoPage } from '../todo-page/todo-page';
import { WeekTodo } from '../week-todo/week-todo';
import { authGuard } from '../guards/auth-guard';

export const TODO_ROUTES: Routes = [
  { path: 'todo', component: TodoPage, canActivate: [authGuard] },
  { path: 'week-todo', component: WeekTodo, canActivate: [authGuard] },
];