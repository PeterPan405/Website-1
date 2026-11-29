/**
 * Marktbreite für die Zahlenkarte vom 29.11.2026 „Eine Woche, zwei
 * Extreme“ – eingefroren aus data/snapshots/marktbreite.json (eigene
 * Aufzeichnung beim Kursabruf: alle Aktien aus data/markets.ts, Veränderung
 * zum letzten Schluss vor dem Tag; Reihe ab 25.06.2025, 375 Handelstage,
 * Stand 29.11.2026).
 *
 * `hoechsterTag`: der Tag mit den meisten steigenden Aktien der ganzen
 * Reihe; der Test rechnet nach, dass kein Tag dazwischen mehr hatte als der
 * 27.11.
 */
export const MARKTBREITE = {
  freitagDavor: {
    d: '2026-11-20',
    steigend: 245,
    fallend: 762,
    unveraendert: 20,
    schnitt: -1.82,
    breite: 75.7,
  },
  freitag: {
    d: '2026-11-27',
    steigend: 815,
    fallend: 197,
    unveraendert: 15,
    schnitt: 1.5,
    breite: 80.5,
  },
  hoechsterTag: {
    d: '2026-04-08',
    steigend: 818,
    fallend: 151,
    unveraendert: 4,
    schnitt: 2.96,
    breite: 84.4,
  },
  tageInReihe: 375,
  reiheAb: '2025-06-25',
} as const
