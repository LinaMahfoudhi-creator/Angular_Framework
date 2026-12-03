import { Routes } from '@angular/router';
import { CV_ROUTES } from './cv-page/cv.routes';
import { TODO_ROUTES } from './todo-page/todo.routes';
import { TOOLS_ROUTES } from './tools.routes';
import { Login } from './login/login';
import { noAuthGuard } from './guards/no-auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'cv', pathMatch: 'full' },
  ...CV_ROUTES,
  ...TODO_ROUTES,
  ...TOOLS_ROUTES,
  { 
  path: 'login',
  component: Login,
  canActivate: [noAuthGuard]
},
  { path: '**', redirectTo: 'cv' },
];