import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { Observable } from 'rxjs';
import type { MachineSnapshot } from './machine.model';

/**
 * Accès à l'API de monitoring. L'adresse est relative : elle se résout sous la base
 * `/monitoring/`, et la passerelle la transmet à `msrv-monitoring` (voir nginx.conf).
 */
@Injectable({ providedIn: 'root' })
export class MachineApi {
  private readonly http = inject(HttpClient);

  lire(): Observable<MachineSnapshot> {
    return this.http.get<MachineSnapshot>('api/machine/metrics');
  }
}
