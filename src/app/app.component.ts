import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**
 * Racine du front : elle ne porte aucune coquille (menu, en-tête, pied de page).
 * Ces éléments sont ceux du shell, qui affiche la page du dashboard.
 */
@Component({
  selector: 'bm-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class App {}
