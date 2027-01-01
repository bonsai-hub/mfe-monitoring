import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BhLayout } from '@bonsai-hub/design-system';

/**
 * Application autonome (ouverte directement sur /monitoring/).
 * Dans le shell, seule la page est chargée : la coquille est alors celle du shell.
 */
@Component({
  selector: 'bm-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BhLayout, RouterOutlet],
  template: `
    <bh-layout>
      <span bhLayoutBrand>monitoring</span>
      <span bhLayoutTitle>Machine</span>
      <router-outlet />
      <span bhLayoutFooter>bonsai · monitoring</span>
    </bh-layout>
  `,
})
export class App {}
