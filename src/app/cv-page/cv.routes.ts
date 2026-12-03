import { Routes } from '@angular/router';
import { CvPage } from './cv-page';
import { CvDetails } from '../cv-details/cv-details';
import { authGuard } from '../guards/auth-guard';

export const CV_ROUTES: Routes = [
  { path: 'cv', component: CvPage, canActivate: [authGuard] },
  { path: 'cv/:id', component: CvDetails, canActivate: [authGuard] },
];