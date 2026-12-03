import { Routes } from '@angular/router';
import { CvPage } from './cv-page';
import { CvDetails } from '../cv-details/cv-details';

export const CV_ROUTES: Routes = [
  { path: 'cv', component: CvPage },
  { path: 'cv/:id', component: CvDetails },
];