import { Component, input, linkedSignal } from '@angular/core';

@Component({
  selector: 'app-premier-composant',
  templateUrl: './premier-composant.html',
  styleUrl: './premier-composant.css',
})
export class PremierComposant {
  readonly defaut = 'lightblue';

  // filled by the router with the :couleur param (undefined on /color)
  couleur_url = input<string | undefined>(undefined, { alias: 'couleur' });

  // editable value: starts from the URL, can be changed by the input and reset button
  couleur = linkedSignal(() => this.couleur_url() ?? this.defaut);
}