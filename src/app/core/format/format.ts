const FORMAT_NOMBRE = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });
const ABSENT = '—';

/** Pourcentage arrondi à une décimale, ou un tiret si la mesure est absente. */
export function formatPourcent(valeur: number | null): string {
  return valeur === null ? ABSENT : `${FORMAT_NOMBRE.format(valeur)} %`;
}

const UNITES_DEBIT = ['o/s', 'Ko/s', 'Mo/s', 'Go/s'] as const;

/** Débit en octets par seconde, exprimé dans l'unité la plus lisible. */
export function formatDebit(octetsParSeconde: number | null): string {
  if (octetsParSeconde === null) {
    return ABSENT;
  }
  let valeur = octetsParSeconde;
  let index = 0;
  while (valeur >= 1000 && index < UNITES_DEBIT.length - 1) {
    valeur /= 1000;
    index += 1;
  }
  return `${FORMAT_NOMBRE.format(valeur)} ${UNITES_DEBIT[index]}`;
}
