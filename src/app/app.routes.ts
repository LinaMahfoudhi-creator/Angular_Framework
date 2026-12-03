import { Routes } from '@angular/router';
import { CV_ROUTES } from './cv-page/cv.routes';
import { TODO_ROUTES } from './todo-page/todo.routes';
import { TOOLS_ROUTES } from './tools.routes';
import { Login } from './login/login';

export const routes: Routes = [
  { path: '', redirectTo: 'cv', pathMatch: 'full' },
  ...CV_ROUTES,
  ...TODO_ROUTES,
  ...TOOLS_ROUTES,
  { path: 'login', component: Login },
  { path: '**', redirectTo: 'cv' },
];