/** Instantané de la machine, tel que renvoyé par `GET /api/machine/metrics` (via la passerelle). */
export interface MachineSnapshot {
  readonly cpuPercent: number | null;
  readonly memoryPercent: number | null;
  readonly diskPercent: number | null;
  readonly networkBytesPerSecond: number | null;
  readonly takenAt: string;
}
