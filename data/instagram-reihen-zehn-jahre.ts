/**
 * Zehn Jahre: Schlusskurse am 2. Dezember (oder dem Handelstag davor) 2016,
 * 2018, 2020, 2022, 2024 und 2026 – Yahoo-Chart-Schnittstelle, interval=1d,
 * gelesen am 03.12.2026 über quellen-holen.yml. Gold und Brent sind die
 * Futures (GC=F, BZ=F), der Euro ist EURUSD=X (Dollar je Euro), Bitcoin
 * BTC-USD (Tagesschluss UTC).
 *
 * Dazu je Wert der tiefste Sturz innerhalb der zehn Jahre: höchster
 * Schlusskurs davor bis tiefster danach, gerechnet über alle Tagesschlüsse
 * vom 28.11.2016 bis 02.12.2026.
 *
 * Futures (GC=F, BZ=F): Yahoo stempelt den Tag mit dem Beginn der Sitzung am
 * Vorabend; im Sommer (EDT) landete der Tag mit dem Winter-Versatz auf dem
 * Vortag. Richtig ist der Zeitstempel plus 12 Stunden (04.12.2026: Brent-Hoch
 * 03.10.2018, nicht 02.10.; Tief 21.04.2020, nicht 20.04. – die Werte und die
 * Tage dazwischen bleiben gleich, die Dezembertage stimmten).
 */
export const ZEHN_JAHRE_TAGE = [
  '2016-12-02',
  '2018-11-30',
  '2020-12-02',
  '2022-12-02',
  '2024-12-02',
  '2026-12-02',
] as const

/** Werte zu den Tagen oben; Bitcoin 2018 ist der 02.12.2018 (Sonntag, rund um die Uhr gehandelt). */
export const ZEHN_JAHRE: Record<
  'DAX' | 'S&P 500' | 'Gold' | 'Bitcoin' | 'Brent' | 'Euro',
  readonly number[]
> = {
  DAX: [10513.35, 11257.24, 13313.24, 14529.39, 19933.62, 25801.24],
  'S&P 500': [2191.95, 2760.17, 3669.01, 4071.7, 6047.15, 7401.26],
  Gold: [1175.1, 1220.2, 1830.2, 1809.6, 2658.5, 3679.5],
  Bitcoin: [777.94, 4139.88, 19201.09, 17088.66, 95865.3, 58867.99],
  Brent: [54.46, 58.71, 48.25, 85.57, 71.83, 95.33],
  Euro: [1.0663, 1.1393, 1.2074, 1.0528, 1.0545, 1.0858],
}

/** Tiefster Sturz je Wert in den zehn Jahren: [Tag, Schlusskurs] des Hochs und des Tiefs. */
export const ZEHN_JAHRE_STURZ = {
  Bitcoin: { hoch: ['2017-12-16', 19497.4], tief: ['2018-12-15', 3236.76] },
  Brent: { hoch: ['2018-10-03', 86.29], tief: ['2020-04-21', 19.33] },
  DAX: { hoch: ['2020-02-19', 13789.0], tief: ['2020-03-18', 8441.71] },
  'S&P 500': { hoch: ['2020-02-19', 3386.15], tief: ['2020-03-23', 2237.4] },
  /* Noch nicht erholt: Schluss 02.12.2026 3.679,5 $ – das Tief ist „bisher“. */
  Gold: { hoch: ['2026-01-29', 5318.4], tief: ['2026-11-20', 3515.4] },
  Euro: { hoch: ['2018-02-02', 1.251], tief: ['2022-09-27', 0.9596] },
} as const
