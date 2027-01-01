import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BhLayout } from '@bonsai-hub/design-system';
import { catchError, map, of, startWith, switchMap, timeout, timer } from 'rxjs';
import { formatDebit, formatPourcent } from '../../core/format/format';
import { MachineApi } from '../../core/machine/machine.api';
import type { MachineSnapshot } from '../../core/machine/machine.model';

type Etat =
  | { readonly statut: 'chargement' }
  | { readonly statut: 'erreur' }
  | { readonly statut: 'ok'; readonly snapshot: MachineSnapshot };

/** Rafraîchissement des métriques, en millisecondes. */
export const INTERVALLE_RAFRAICHISSEMENT_MS = 10_000;

/** Délai maximum d’une lecture : au-delà, la page passe en erreur au lieu d’attendre. */
export const DELAI_LECTURE_MS = 8_000;

@Component({
  selector: 'bm-dashboard-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BhLayout, DatePipe],
  template: `
    <bh-layout>
      <span bhLayoutBrand>monitoring</span>
      <span bhLayoutTitle>Machine</span>
      <section class="dashboard">
        <h1>Machine</h1>
        @if (snapshot(); as s) {
          <div class="cartes">
            <article class="carte">
              <h2>Processeur</h2>
              <p class="valeur">{{ formatPourcent(s.cpuPercent) }}</p>
            </article>
            <article class="carte">
              <h2>Mémoire</h2>
              <p class="valeur">{{ formatPourcent(s.memoryPercent) }}</p>
            </article>
            <article class="carte">
              <h2>Disque racine</h2>
              <p class="valeur">{{ formatPourcent(s.diskPercent) }}</p>
            </article>
            <article class="carte">
              <h2>Réseau (réception)</h2>
              <p class="valeur">{{ formatDebit(s.networkBytesPerSecond) }}</p>
            </article>
          </div>
          <p class="mesure">
            Mesuré à {{ s.takenAt | date: 'HH:mm:ss' }}, actualisé toutes les 10 secondes.
          </p>
        } @else if (erreur()) {
          <p role="alert">
            Les métriques sont indisponibles pour le moment. Nouvel essai automatique.
          </p>
        } @else {
          <p>Chargement des métriques…</p>
        }
      </section>
      <span bhLayoutFooter>bonsai · monitoring</span>
    </bh-layout>
  `,
  styles: `
    .dashboard {
      display: grid;
      gap: var(--bh-space-4);
    }
    h1 {
      margin: 0;
      font-size: 1.8rem;
    }
    .cartes {
      display: grid;
      gap: var(--bh-space-3);
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    }
    .carte {
      padding: var(--bh-space-4);
      border-radius: var(--bh-radius);
      background: var(--bh-surface);
    }
    .carte h2 {
      margin: 0;
      font-size: 0.95rem;
      font-weight: 500;
      color: var(--bh-text-muted);
    }
    .valeur {
      margin: var(--bh-space-2) 0 0;
      font-size: 1.6rem;
      font-variant-numeric: tabular-nums;
    }
    .mesure,
    p {
      margin: 0;
      color: var(--bh-text-muted);
    }
  `,
})
export class DashboardPage {
  private readonly api = inject(MachineApi);

  private readonly etat = toSignal<Etat, Etat>(
    timer(0, INTERVALLE_RAFRAICHISSEMENT_MS).pipe(
      switchMap(() =>
        this.api.lire().pipe(
          timeout(DELAI_LECTURE_MS),
          map((snapshot): Etat => ({ statut: 'ok', snapshot })),
          catchError(() => of<Etat>({ statut: 'erreur' })),
        ),
      ),
      startWith<Etat>({ statut: 'chargement' }),
    ),
    { initialValue: { statut: 'chargement' } },
  );

  protected readonly snapshot = computed(() => {
    const courant = this.etat();
    return courant.statut === 'ok' ? courant.snapshot : null;
  });

  protected readonly erreur = computed(() => this.etat().statut === 'erreur');

  protected readonly formatPourcent = formatPourcent;
  protected readonly formatDebit = formatDebit;
}
