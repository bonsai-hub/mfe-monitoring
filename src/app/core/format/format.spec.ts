import { describe, expect, it } from 'vitest';
import { formatDebit, formatPourcent } from './format';

describe('formatPourcent', () => {
  it('arrondit à une décimale et ajoute le signe', () => {
    expect(formatPourcent(15.66)).toBe('15,7 %');
  });

  it('affiche un tiret pour une mesure absente', () => {
    expect(formatPourcent(null)).toBe('—');
  });
});

describe('formatDebit', () => {
  it('choisit l’unité la plus lisible', () => {
    expect(formatDebit(29.2)).toBe('29,2 o/s');
    expect(formatDebit(27_966)).toBe('28 Ko/s');
    expect(formatDebit(2_500_000)).toBe('2,5 Mo/s');
  });

  it('affiche un tiret pour une mesure absente', () => {
    expect(formatDebit(null)).toBe('—');
  });
});
