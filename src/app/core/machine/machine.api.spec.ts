import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { MachineApi } from './machine.api';
import type { MachineSnapshot } from './machine.model';

describe('MachineApi', () => {
  let api: MachineApi;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    api = TestBed.inject(MachineApi);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    TestBed.resetTestingModule();
  });

  it('lit les métriques sur l’adresse absolue de l’API', () => {
    const attendu: MachineSnapshot = {
      cpuPercent: 15.7,
      memoryPercent: 19.2,
      diskPercent: 9.1,
      networkBytesPerSecond: 29.2,
      takenAt: '2027-01-01T16:04:52.164Z',
    };
    let recu: MachineSnapshot | undefined;

    api.lire().subscribe((snapshot) => (recu = snapshot));
    http.expectOne('/monitoring/api/machine/metrics').flush(attendu);

    expect(recu).toEqual(attendu);
  });
});
