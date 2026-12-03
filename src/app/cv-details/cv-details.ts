import { Component, computed, effect, inject, input, resource, untracked } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { CvService } from '../cv.service';
import { EmbaucheService } from '../embauche.service';
import { ToastService } from '../toast.service';

@Component({
  selector: 'app-cv-details',
  templateUrl: './cv-details.html',
})
export class CvDetails {
  private cvService = inject(CvService);
  private embaucheService = inject(EmbaucheService);
  private toast = inject(ToastService);
  private router = inject(Router);

  id = input.required<string>();

  cvResource = resource({
    params: () => Number(this.id()),
    loader: ({ params: id }) => firstValueFrom(this.cvService.getCvById(id)),
  });

  // API si OK, FakeCv si erreur, null le temps du premier chargement
  cv = computed(() => {
    if (this.cvResource.hasValue()) return this.cvResource.value();
    if (this.cvResource.error()) return this.cvService.getFakeCvById(Number(this.id())) ?? null;
    return null;
  });

  constructor() {
    effect(() => {
      if (this.cvResource.error()) {
        untracked(() =>
          this.toast.show("Problème de connexion à l'API : détails fictifs affichés.", 'danger'),
        );
      }
    });
  }

  supprimer() {
    const cv = this.cv();
    if (!cv) return;
    this.cvService.deleteCv(cv.id);
    this.embaucheService.retirer(cv.id);
    this.router.navigate(['/cv']);
  }
}