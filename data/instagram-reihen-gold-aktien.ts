/**
 * Gold an den schwärzesten Tagen des S&P 500: alle Handelstage vom 05.12.2016
 * bis 02.12.2026, an denen der S&P 500 mehr als 3 % verlor (Schluss gegen
 * Vortagsschluss), dazu die Veränderung des Gold-Futures (GC=F) am selben Tag,
 * ebenfalls Schluss gegen Vortagsschluss. Yahoo-Chart-Schnittstelle,
 * interval=1d, gelesen am 03.12.2026 über quellen-holen.yml. Tage, an denen
 * eine der beiden Reihen keinen Schluss hat, fehlen (2490 Tage).
 *
 * Tag des Futures = Zeitstempel plus 12 Stunden (Yahoo stempelt mit dem Beginn
 * der Sitzung am Vorabend). Sortiert vom schwärzesten Tag an.
 */
export const SP500_SCHWARZE_TAGE: readonly {
  tag: string
  sp500: number
  sp500Schluss: number
  gold: number
  goldSchluss: number
}[] = [
  {
    tag: '2020-03-16',
    sp500: -11.98,
    sp500Schluss: 2386.13,
    gold: -1.97,
    goldSchluss: 1485.9,
  },
  {
    tag: '2020-03-12',
    sp500: -9.51,
    sp500Schluss: 2480.64,
    gold: -3.17,
    goldSchluss: 1589.3,
  },
  {
    tag: '2020-03-09',
    sp500: -7.6,
    sp500Schluss: 2746.56,
    gold: 0.22,
    goldSchluss: 1674.5,
  },
  {
    tag: '2025-04-04',
    sp500: -5.97,
    sp500Schluss: 5074.08,
    gold: -2.76,
    goldSchluss: 3035.4,
  },
  {
    tag: '2020-06-11',
    sp500: -5.89,
    sp500Schluss: 3002.1,
    gold: 1.11,
    goldSchluss: 1739.8,
  },
  {
    tag: '2020-03-18',
    sp500: -5.18,
    sp500Schluss: 2398.1,
    gold: -3.12,
    goldSchluss: 1477.3,
  },
  {
    tag: '2020-03-11',
    sp500: -4.89,
    sp500Schluss: 2741.38,
    gold: -1.07,
    goldSchluss: 1641.4,
  },
  {
    tag: '2025-04-03',
    sp500: -4.84,
    sp500Schluss: 5396.52,
    gold: -1.41,
    goldSchluss: 3121.7,
  },
  {
    tag: '2020-02-27',
    sp500: -4.42,
    sp500Schluss: 2978.76,
    gold: 0.0,
    goldSchluss: 1640.0,
  },
  {
    tag: '2020-04-01',
    sp500: -4.41,
    sp500Schluss: 2470.5,
    gold: -0.33,
    goldSchluss: 1578.2,
  },
  {
    tag: '2026-11-05',
    sp500: -4.36,
    sp500Schluss: 7353.73,
    gold: 0.99,
    goldSchluss: 4113.5,
  },
  {
    tag: '2020-03-20',
    sp500: -4.34,
    sp500Schluss: 2304.92,
    gold: 0.37,
    goldSchluss: 1484.0,
  },
  {
    tag: '2022-09-13',
    sp500: -4.32,
    sp500Schluss: 3932.69,
    gold: -1.33,
    goldSchluss: 1717.4,
  },
  {
    tag: '2018-02-05',
    sp500: -4.1,
    sp500Schluss: 2648.94,
    gold: -0.05,
    goldSchluss: 1333.0,
  },
  {
    tag: '2022-05-18',
    sp500: -4.04,
    sp500Schluss: 3923.68,
    gold: -0.16,
    goldSchluss: 1815.9,
  },
  {
    tag: '2022-06-13',
    sp500: -3.88,
    sp500Schluss: 3749.63,
    gold: -2.33,
    goldSchluss: 1831.8,
  },
  {
    tag: '2018-02-08',
    sp500: -3.75,
    sp500Schluss: 2581.0,
    gold: 0.4,
    goldSchluss: 1316.9,
  },
  {
    tag: '2026-11-20',
    sp500: -3.7,
    sp500Schluss: 6910.39,
    gold: -4.62,
    goldSchluss: 3515.4,
  },
  {
    tag: '2022-04-29',
    sp500: -3.63,
    sp500Schluss: 4131.93,
    gold: 1.08,
    goldSchluss: 1911.7,
  },
  {
    tag: '2022-05-05',
    sp500: -3.56,
    sp500Schluss: 4146.87,
    gold: 0.37,
    goldSchluss: 1875.7,
  },
  {
    tag: '2020-10-28',
    sp500: -3.53,
    sp500Schluss: 3271.03,
    gold: -1.71,
    goldSchluss: 1879.2,
  },
  {
    tag: '2020-09-03',
    sp500: -3.51,
    sp500Schluss: 3455.06,
    gold: -0.35,
    goldSchluss: 1937.8,
  },
  {
    tag: '2025-04-10',
    sp500: -3.46,
    sp500Schluss: 5268.05,
    gold: 3.19,
    goldSchluss: 3177.5,
  },
  {
    tag: '2020-03-05',
    sp500: -3.39,
    sp500Schluss: 3023.94,
    gold: 1.54,
    goldSchluss: 1666.4,
  },
  {
    tag: '2022-08-26',
    sp500: -3.37,
    sp500Schluss: 4057.66,
    gold: -1.22,
    goldSchluss: 1749.8,
  },
  {
    tag: '2020-03-27',
    sp500: -3.37,
    sp500Schluss: 2541.47,
    gold: -1.59,
    goldSchluss: 1623.9,
  },
  {
    tag: '2020-02-24',
    sp500: -3.35,
    sp500Schluss: 3225.89,
    gold: 1.69,
    goldSchluss: 1672.4,
  },
  {
    tag: '2018-10-10',
    sp500: -3.29,
    sp500Schluss: 2785.68,
    gold: 0.18,
    goldSchluss: 1189.3,
  },
  {
    tag: '2022-06-16',
    sp500: -3.25,
    sp500Schluss: 3666.77,
    gold: 1.67,
    goldSchluss: 1849.9,
  },
  {
    tag: '2018-12-04',
    sp500: -3.24,
    sp500Schluss: 2700.06,
    gold: 0.58,
    goldSchluss: 1241.1,
  },
  {
    tag: '2022-05-09',
    sp500: -3.2,
    sp500Schluss: 3991.24,
    gold: -1.29,
    goldSchluss: 1858.6,
  },
  {
    tag: '2018-10-24',
    sp500: -3.09,
    sp500Schluss: 2656.1,
    gold: -0.45,
    goldSchluss: 1227.8,
  },
  {
    tag: '2020-04-21',
    sp500: -3.07,
    sp500Schluss: 2736.56,
    gold: -1.38,
    goldSchluss: 1678.2,
  },
  {
    tag: '2020-02-25',
    sp500: -3.03,
    sp500Schluss: 3128.21,
    gold: -1.52,
    goldSchluss: 1646.9,
  },
]

/**
 * Die vier Rückschläge des S&P 500 um mehr als 15 % (Schlusshoch bis
 * Schlusstief) in denselben zehn Jahren, und Gold über dieselben Tage. 2018:
 * Für den 24.12.2018 hat die Gold-Reihe keinen Schluss – gerechnet bis 21.12.
 */
export const SP500_RUECKSCHLAEGE = [
  {
    hoch: '2018-09-20',
    tief: '2018-12-24',
    sp500: [2930.75, 2351.1],
    goldBis: '2018-12-21',
    gold: [1206.2, 1253.8],
  },
  {
    hoch: '2020-02-19',
    tief: '2020-03-23',
    sp500: [3386.15, 2237.4],
    goldBis: '2020-03-23',
    gold: [1607.5, 1567.0],
  },
  {
    hoch: '2022-01-03',
    tief: '2022-10-12',
    sp500: [4796.56, 3577.03],
    goldBis: '2022-10-12',
    gold: [1800.1, 1677.5],
  },
  {
    hoch: '2025-02-19',
    tief: '2025-04-08',
    sp500: [6144.15, 4982.77],
    goldBis: '2025-04-08',
    gold: [2936.1, 2990.2],
  },
] as const
