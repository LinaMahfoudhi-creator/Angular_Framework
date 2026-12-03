import { HttpClient } from '@angular/common/http';
import { Injectable, computed, effect, inject, resource, untracked } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Cv } from './cv';
import { FAKE_CVS } from './fake-cvs';
import { ToastService } from './toast.service';

const API_URL = 'https://apilb.tridevs.net/api/personnes';
const token = '?access_token=0skEDuipgVsrHi9GviFpcKCTl6FaWukjNFLb4VBd9zsyBYUFT5kbN3hXYeISZdby';
@Injectable({ providedIn: 'root' })
export class CvService {
  private http = inject(HttpClient);
  private toast = inject(ToastService);

  // sans `params`, le loader s'exécute une seule fois (et à chaque reload())
  private cvsResource = resource({
  loader: () => firstValueFrom(this.http.get<Cv[]>(`${API_URL}${token}`)),
  });

  readonly loading = this.cvsResource.isLoading;

  // données de l'API si le chargement a réussi, FakeCvs sinon
  readonly cvs = computed(() =>
  this.cvsResource.hasValue()
    ? this.cvsResource.value()
    : FAKE_CVS,
  );

  constructor() {
    effect(() => {
      if (this.cvsResource.error()) {
        // untracked : toast.show lit et écrit un signal, ce qui relancerait l'effect en boucle
        untracked(() =>
          this.toast.show("Problème de connexion à l'API : données fictives affichées.", 'danger'),
        );
      }
    });
  }

  reload() {
    this.cvsResource.reload();
  }

  getCvById(id: number) {
    return this.http.get<Cv>(`${API_URL}/${id}`);
  }

  getFakeCvById(id: number): Cv | undefined {
    return FAKE_CVS.find((cv) => cv.id === id);
  }

  // renvoie l'Observable : c'est l'appelant qui s'y inscrit
  deleteCv(id: number) {
    return this.http.delete(`${API_URL}/${id}${token}`).subscribe({
      next: () => {
        this.toast.show('CV supprimé avec succès', 'success');
        this.reload();
      },
      error: (err) => {
        console.error(err);
        this.toast.show("Problème de connexion à l'API : suppression impossible.", 'danger');
      },
    });
  }
}