import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-18.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-18 00:15 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-18',
  intro:
    'Wall Street legt zu, Micron und Nike melden gemischte Zahlen, Japan steht vor der BoJ-Zinsentscheidung, und die EZB erhöht den Leitzins zum dritten Mal.',
  top: [
    {
      headline: 'Wall Street legt den zweiten Tag in Folge kräftig zu',
      summary: [
        'Die US-Börsen legen am Donnerstag den zweiten Tag in Folge kräftig zu. Der Dow Jones gewinnt rund 2,2 Prozent auf 48.973 Punkte, der Nasdaq Composite springt 4,1 Prozent auf 24.420 Punkte. Nvidia klettert um rund zwölf Prozent, der Philadelphia Semiconductor Index um 7,6 Prozent.',
        'Samsung kündigt eine Investition von bis zu 133 Milliarden Dollar in US-Chipfabriken an. Auch der Dax profitiert und schließt bei 25.175 Punkten über der 25.000er-Marke.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein Rückschlag bei wenigen Chipwerten könnte die ganze Rally kippen, solange sie kaum über den Halbleitersektor hinausreicht.',
      relatedTopics: ['boerse', 'risiko-und-rendite'],
      relatedSymbols: ['nasdaq-100', 'nvidia', 'dax'],
      sources: [
        {
          label:
            'Handelsblatt: Dow, S&P 500, Nasdaq – Wall Street schließt deutlich im Plus',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/marktberichte/dow-sp-500-nasdaq-wall-street-schliesst-deutlich-im-plus/100278631.html',
        },
        {
          label:
            'WirtschaftsWoche: Börse USA – US-Aktien erholen sich, Stimmung für Techwerte hellt sich massiv auf',
          url: 'https://www.wiwo.de/finanzen/boerse/boerse-usa-us-aktien-erholen-sich-stimmung-fuer-techwerte-hellt-sich-massiv-auf/100278748.html',
        },
      ],
    },
    {
      headline: 'Micron vervierfacht seine Erlöse, doch die Aktie sackt ab',
      summary: [
        'Micron übertrifft im ersten Geschäftsquartal 2027 die Erwartungen deutlich. Der Umsatz steigt auf 63,61 Milliarden Dollar, mehr als das Vierfache des Vorjahrswerts. Der bereinigte Gewinn je Aktie liegt bei 39,93 Dollar, auch der Ausblick für das laufende Quartal fällt optimistisch aus.',
        'Die Aktie fällt dennoch nachbörslich um mehr als sieben Prozent. Firmenchef Sanjay Mehrotra verweist auf nicht näher genannte Faktoren beim Nachfrageausblick.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Wenn die Erwartungen schon vor Veröffentlichung extrem hoch liegen, reicht selbst ein deutliches Übertreffen oft nicht mehr aus, um den Kurs zu stützen.',
      relatedTopics: ['aktie', 'risiko-und-rendite'],
      relatedSymbols: ['nasdaq-100', 'nvidia'],
      sources: [
        {
          label:
            'CNBC: Micron beats on earnings as revenue more than quadruples. Stock still drops',
          url: 'https://www.cnbc.com/2026/12/17/micron-mu-q1-earnings-report-2027.html',
        },
      ],
    },
    {
      headline: 'Japans Kerninflation steigt auf Jahreshoch vor Zinsentscheid der BoJ',
      summary: [
        'Japans Kerninflation steigt im November auf 2,6 Prozent, das höchste Niveau seit einem Jahr. Die allgemeine Teuerung klettert von 2,3 auf 2,5 Prozent, während die um Energie bereinigte Kern-Kern-Rate bei 2,2 Prozent verharrt.',
        'Die Bank of Japan entscheidet am selben Tag über die Zinsen. Der Markt rechnet mit einer Anhebung auf 1,5 Prozent, dem höchsten Stand seit 31 Jahren.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Drei verschiedene Inflationskennzahlen für denselben Monat zeigen, wie stark das Ergebnis vom gewählten Maßstab abhängt – und warum Notenbanken genauer hinschauen als nur auf die Schlagzeile.',
      relatedTopics: ['notenbanken-geldpolitik', 'inflation'],
      relatedSymbols: ['nikkei-225', 'eur-jpy'],
      sources: [
        {
          label:
            'CNBC: Japan core inflation surges to highest in a year as markets brace for BOJ decision',
          url: 'https://www.cnbc.com/2026/12/18/japan-november-inflation-boj-rates.html',
        },
      ],
    },
    {
      headline: 'Nike: Die Trendwende lässt weiter auf sich warten',
      summary: [
        'Nike verfehlt im zweiten Geschäftsquartal Umsatz und Gewinn je Aktie. Der Erlös sinkt um 11 Prozent auf 11,02 Milliarden Dollar, in Greater China bricht er um 29 Prozent ein.',
        'Das Unternehmen hält trotzdem an seiner Jahresprognose fest und setzt auf ein Sparprogramm mit jährlich rund 2,5 Milliarden Dollar Einsparungen bis 2031.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Eine einzelne globale Kennzahl verdeckt, wie unterschiedlich einzelne Märkte eines Konzerns tatsächlich laufen – und warum eine Jahresprognose ein schwaches Quartal verkraften kann.',
      relatedTopics: ['aktie', 'aktien-laender-branchen'],
      relatedSymbols: ['nike'],
      sources: [
        {
          label:
            'CNBC: Nike misses earnings and revenue estimates as sales drop in all key markets',
          url: 'https://www.cnbc.com/2026/12/17/nike-nke-q2-2027-earnings.html',
        },
        {
          label: 'onvista: Trendwende braucht Zeit – Nike-Zahlen verfehlen Erwartungen',
          url: 'https://www.onvista.de/news/2026/12-17-trendwende-braucht-zeit-nike-zahlen-verfehlen-erwartungen-0-10-26594071',
        },
      ],
    },
    {
      headline: 'EZB hebt Leitzins zum dritten Mal in diesem Jahr an',
      summary: [
        'Die EZB hebt ihren Einlagenzins von 2,5 auf 2,75 Prozent an, die dritte Erhöhung in diesem Jahr. Der Schritt kam erwartet, der Dax reagiert kaum darauf.',
        'EZB-Präsidentin Christine Lagarde begründet die Entscheidung mit einem anhaltenden Energieschock und warnt vor möglichen Folgeeffekten, bleibt aber zuversichtlich.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Weil der Markt die Erhöhung längst erwartet hatte, bewegte nicht die Entscheidung selbst die Kurse, sondern die parallele Erholung der US-Technologiewerte.',
      relatedTopics: ['notenbanken-geldpolitik', 'inflation'],
      relatedSymbols: ['dax', 'eur-usd'],
      sources: [
        {
          label:
            'Tagesschau: EZB hebt Leitzins zum dritten Mal an und erwartet mehr Inflation',
          url: 'https://www.tagesschau.de/wirtschaft/finanzen/ezb-sitzung-leitzins-102.html',
        },
        {
          label:
            'Handelsblatt: Dritte Zinserhöhung seit Juni – Das sagt EZB-Chefin Lagarde',
          url: 'https://www.handelsblatt.com/finanzen/geldpolitik/ezb-dritte-zinserhoehung-seit-juni-das-sagt-praesidentin-lagarde/100278642.html',
        },
      ],
    },
  ],
  further: [],
}
