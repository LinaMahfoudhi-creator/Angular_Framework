import { Routes } from '@angular/router';
import { PremierComposant } from './premier-composant/premier-composant';
import { Ttc } from './ttc/ttc';
import { MiniWord } from './mini-word/mini-word';
import { RainbowWriter } from './rainbow-writer/rainbow-writer';
import { authGuard } from './guards/auth-guard';

export const TOOLS_ROUTES: Routes = [
  { path: 'color', component: PremierComposant, canActivate: [authGuard] },
  { path: 'color/:couleur', component: PremierComposant, canActivate: [authGuard] },
  { path: 'ttc', component: Ttc, canActivate: [authGuard] },
  { path: 'mini-word', component: MiniWord, canActivate: [authGuard] },
  { path: 'rainbow', component: RainbowWriter, canActivate: [authGuard] },
];