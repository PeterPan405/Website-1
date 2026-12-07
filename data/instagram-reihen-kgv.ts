/**
 * Kurs und verwässerter Gewinn je Aktie (US-Dollar) für die Zahlenkarte vom
 * 07.12.2026 „Was kostet 1 $ Gewinn?“ – eingefroren, damit die Karte in einer
 * Woche dieselben Zahlen zeigt und der Test das KGV hieraus nachrechnet.
 *
 * Gewinn je Aktie: US-Börsenaufsicht SEC, XBRL-Pflichtmeldungen, Konzept
 * `us-gaap/EarningsPerShareDiluted`, jeweils die letzten zwei vollen
 * Geschäftsjahre aus dem jüngsten 10-K (companyconcept-API, abgerufen
 * 07.12.2026 über quellen-holen.yml; `jahresende` und `meldung` = Ende des
 * jüngeren Geschäftsjahres und Aktenzeichen des 10-K).
 *
 * Nicht aus data/snapshots/fundamentaldaten.json: Dort stehen bei Apple,
 * Microsoft und Costco noch die Vorjahresgewinne, obwohl die 10-K für 2026
 * schon vorliegen, und bei manchen Firmen Umsatz und Gewinn aus
 * verschiedenen Jahren.
 *
 * Kurs: Schlusskurs Freitag, 04.12.2026, data/snapshots/kurse-aktuell.json
 * (Yahoo Finance, abgerufen 07.12.2026 07:49 UTC).
 */
export const KGV_GROSSE = [
  {
    name: 'Tesla',
    kurs: 410.65,
    epsVorjahr: 2.04,
    eps: 1.08,
    jahresende: '2025-12-31',
    meldung: '0001628280-26-003952',
  },
  {
    name: 'Palantir',
    kurs: 177.92,
    epsVorjahr: 0.19,
    eps: 0.63,
    jahresende: '2025-12-31',
    meldung: '0001321655-26-000011',
  },
  {
    name: 'Eli Lilly',
    kurs: 1424.07,
    epsVorjahr: 11.71,
    eps: 22.95,
    jahresende: '2025-12-31',
    meldung: '0000059478-26-000013',
  },
  {
    name: 'Costco',
    kurs: 1105.04,
    epsVorjahr: 18.21,
    eps: 20.76,
    jahresende: '2026-08-30',
    meldung: '0000909832-26-000093',
  },
  {
    name: 'Walmart',
    kurs: 126.76,
    epsVorjahr: 2.41,
    eps: 2.73,
    jahresende: '2026-01-31',
    meldung: '0000104169-26-000055',
  },
  {
    name: 'Apple',
    kurs: 345.87,
    epsVorjahr: 7.46,
    eps: 8.98,
    jahresende: '2026-09-26',
    meldung: '0000320193-26-000026',
  },
  {
    name: 'Coca-Cola',
    kurs: 95.72,
    epsVorjahr: 2.46,
    eps: 3.04,
    jahresende: '2025-12-31',
    meldung: '0001628280-26-010047',
  },
  {
    name: 'Nvidia',
    kurs: 138.81,
    epsVorjahr: 2.94,
    eps: 4.9,
    jahresende: '2026-01-25',
    meldung: '0001045810-26-000021',
  },
  {
    name: 'Meta',
    kurs: 625.7,
    epsVorjahr: 23.86,
    eps: 23.49,
    jahresende: '2025-12-31',
    meldung: '0001628280-26-003942',
  },
  {
    name: 'Microsoft',
    kurs: 450,
    epsVorjahr: 13.64,
    eps: 17.95,
    jahresende: '2026-06-30',
    meldung: '0001193125-26-323660',
  },
  {
    name: 'JPMorgan',
    kurs: 317.85,
    epsVorjahr: 19.75,
    eps: 20.02,
    jahresende: '2025-12-31',
    meldung: '0001628280-26-008131',
  },
] as const

/** KGV = Kurs ÷ Gewinn je Aktie, auf eine Nachkommastelle. */
export const kgv = (n: string) => {
  const x = KGV_GROSSE.find((g) => g.name === n)!
  return Math.round((x.kurs / x.eps) * 10) / 10
}

/** Veränderung des Gewinns je Aktie zum Vorjahr in %, eine Nachkommastelle. */
export const epsWachstum = (n: string) => {
  const x = KGV_GROSSE.find((g) => g.name === n)!
  return Math.round((x.eps / x.epsVorjahr - 1) * 1000) / 10
}
