import { Routes } from '@angular/router';
import { PremierComposant } from './premier-composant/premier-composant';
import { Ttc } from './ttc/ttc';
import { MiniWord } from './mini-word/mini-word';
import { RainbowWriter } from './rainbow-writer/rainbow-writer';

export const TOOLS_ROUTES: Routes = [
  { path: 'color', component: PremierComposant },
  { path: 'color/:couleur', component: PremierComposant },
  { path: 'ttc', component: Ttc },
  { path: 'mini-word', component: MiniWord },
  { path: 'rainbow', component: RainbowWriter },
];