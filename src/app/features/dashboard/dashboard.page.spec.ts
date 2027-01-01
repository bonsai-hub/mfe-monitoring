import { cleanup, render, screen } from '@testing-library/angular';
import { TestBed } from '@angular/core/testing';
import { provideBonsaiI18n } from '@bonsai-hub/design-system';
import { afterEach, describe, expect, it } from 'vitest';
import { of, throwError } from 'rxjs';
import { MachineApi } from '../../core/machine/machine.api';
import type { MachineSnapshot } from '../../core/machine/machine.model';
import { DashboardPage } from './dashboard.page';

const mesure: MachineSnapshot = {
  cpuPercent: 15.66,
  memoryPercent: 19.2,
  diskPercent: 9.1,
  networkBytesPerSecond: 29.2,
  takenAt: '2027-01-01T16:04:52.164Z',
};

describe('DashboardPage', () => {
  afterEach(() => {
    cleanup();
    TestBed.resetTestingModule();
  });

  it('affiche les quatre métriques de la machine', async () => {
    await render(DashboardPage, {
      providers: [
        provideBonsaiI18n('fr'),
        { provide: MachineApi, useValue: { lire: () => of(mesure) } },
      ],
    });

    expect(await screen.findByText('15,7 %')).toBeTruthy();
    expect(screen.getByText('Processeur')).toBeTruthy();
    expect(screen.getByText('29,2 o/s')).toBeTruthy();
  });

  it('affiche un message quand l’API ne répond pas', async () => {
    await render(DashboardPage, {
      providers: [
        provideBonsaiI18n('fr'),
        { provide: MachineApi, useValue: { lire: () => throwError(() => new Error('panne')) } },
      ],
    });

    expect(await screen.findByRole('alert')).toBeTruthy();
  });
});
