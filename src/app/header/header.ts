import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
})

export class Header {
  liens = [
    { chemin: '/cv', label: 'CV' },
    { chemin: '/color', label: 'Color', queryParams: { couleur: 'lightblue' } },
    { chemin: '/login', label: 'Login' },
    { chemin: '/todo', label: 'Todo' },
    { chemin: '/week-todo', label: 'Week Todo' },
    { chemin: '/ttc', label: 'TTC' },
    { chemin: '/mini-word', label: 'Mini word' },
    { chemin: '/rainbow', label: 'Rainbow' },
  ];
}