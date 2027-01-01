import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { Observable } from 'rxjs';
import type { MachineSnapshot } from './machine.model';

/**
 * Accès à l'API de monitoring. L'adresse est absolue (`/monitoring/api/…`) : le dashboard peut être
 * chargé par le shell sur une autre page, et la passerelle la transmet à `msrv-monitoring` (voir nginx.conf).
 */
@Injectable({ providedIn: 'root' })
export class MachineApi {
  private readonly http = inject(HttpClient);

  lire(): Observable<MachineSnapshot> {
    return this.http.get<MachineSnapshot>('/monitoring/api/machine/metrics');
  }
}
