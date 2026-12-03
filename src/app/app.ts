import { Component } from '@angular/core';
import { CvPage } from './cv-page/cv-page';
import { ToastContainer } from './toast-container/toast-container';
import { Header } from './header/header';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [CvPage, ToastContainer, Header, RouterOutlet],
  templateUrl: './app.html',
})
export class App {}