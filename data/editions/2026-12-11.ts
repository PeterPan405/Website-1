import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-11.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-11 01:31 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-11',
  intro:
    'Die Wall Street rutscht nach US-Inflationsdaten ab, der digitale Euro soll 2029 kommen, und im Wirecard-Prozess fordert die Anklage 13 Jahre Haft.',
  top: [
    {
      headline: 'Dow fällt 3,1 Prozent nach Inflationsdaten',
      summary: [
        'Der Dow Jones verlor am Donnerstag 1500 Punkte. Es war laut Handelsblatt der größte Tagesverlust seit Anfang November. Der S&P 500 fiel um 2,9 Prozent, der Nasdaq um drei Prozent.',
        'Das Angstbarometer VIX stieg über 26. Auslöser waren die US-Verbraucherpreise, die im November um 3,7 Prozent über dem Vorjahr lagen. Das hatten Ökonomen erwartet.',
        'Hinzu kam der Baustopp eines KI-Rechenzentrums wegen fehlender Finanzierung.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Die Inflationsdaten stützen die Erwartung weiterer US-Zinserhöhungen im neuen Jahr. Die CME sieht die Wahrscheinlichkeit für einen Schritt im Januar bei 78 Prozent.',
      relatedTopics: ['inflation', 'notenbanken-geldpolitik'],
      relatedSymbols: ['dow-jones', 'sp500', 'nasdaq-100'],
      sources: [
        {
          label: 'Handelsblatt, 10.12.2026, 20:48 Uhr',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/marktberichte/dow-sp-500-nasdaq-dow-schliesst-nach-inflationsdaten-und-ki-sorgen-tief-im-minus/100276733.html',
        },
        {
          label: 'Handelsblatt, 10.12.2026',
          url: 'https://www.handelsblatt.com/finanzen/geldpolitik/fed-neue-inflationsdaten-staerken-aussicht-auf-hoehere-zinsen/100275730.html',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'Digitaler Euro soll 2029 kommen',
      summary: [
        'EU-Parlament und Mitgliedstaaten haben sich vorläufig auf einen Rechtsrahmen für den digitalen Euro geeinigt. Die EZB peilt den Start für 2029 an. Er soll Bargeld ergänzen und für Verbraucher grundsätzlich kostenfrei sein.',
        'Händler sollen ihn annehmen müssen. Rat und Parlament müssen noch formell zustimmen.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Europa soll damit unabhängiger von US-Anbietern wie Visa, Mastercard und PayPal werden, die den Zahlungsverkehr bisher dominieren.',
      relatedTopics: ['geldsystem'],
      relatedSymbols: ['eur-usd', 'visa'],
      sources: [
        {
          label: 'tagesschau.de, 10.12.2026',
          url: 'https://www.tagesschau.de/wirtschaft/finanzen/eu-digitaler-euro-100.html',
        },
      ],
    },
    {
      headline: 'Wirecard: 13 Jahre Haft für Braun gefordert',
      summary: [
        'Im Wirecard-Prozess fordert die Staatsanwaltschaft 13 Jahre Haft für Markus Braun. Das sagte sie am 300. Verhandlungstag vor dem Landgericht München I. Braun bestreitet die Vorwürfe.',
        'Für zwei Mitangeklagte fordert die Anklage neuneinhalb und sechs Jahre. Das Urteil wird am 14. Januar erwartet.',
      ],
      category: 'Steuern & Recht',
      whyItMatters:
        'Wirecard war bis zur Pleite im Dax notiert. Der Fall gilt als einer der größten deutschen Wirtschaftsskandale.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['dax'],
      sources: [
        {
          label: 'tagesschau.de, 10.12.2026',
          url: 'https://www.tagesschau.de/wirtschaft/unternehmen/wirecard-braun-112.html',
        },
      ],
    },
    {
      headline: 'Mercedes-Beschäftigte stimmen Lohnverzicht zu',
      summary: [
        'Die IG-Metall-Mitglieder bei Mercedes haben dem Zukunftspaket zugestimmt. Für fünf Jahre steigt die Wochenarbeitszeit auf 37,5 Stunden, ohne Lohnausgleich. Dazu kommen acht Prozent weniger Tarifniveau.',
        'Im Gegenzug bleiben alle deutschen Werke erhalten. Mercedes verspricht mehr als sieben Milliarden Euro an Investitionen.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Mercedes ist das erste Unternehmen, das den neuen Tarifvertrag der Metall- und Elektroindustrie für Investitionen gegen befristeten Verzicht nutzt.',
      relatedTopics: ['aktien-laender-branchen'],
      relatedSymbols: ['mercedes-benz'],
      sources: [
        {
          label: 'tagesschau.de, 10.12.2026',
          url: 'https://www.tagesschau.de/wirtschaft/arbeitsmarkt/mercedes-gewerkschaft-tarifeinigung-100.html',
        },
      ],
    },
    {
      headline: 'Trump will Zollpause mit China verlängern',
      summary: [
        'Donald Trump will die Pause im Handelsstreit mit China verlängern. „Wir werden sie verlängern, ja“, sagte der US-Präsident. Die Vereinbarung läuft am 10. Januar aus.',
        'Trump und Xi Jinping treffen sich kommende Woche beim G20-Gipfel in Florida. Dort soll es um die Verlängerung gehen. Scheitert sie, könnten die US-Zölle auf chinesische Waren laut tagesschau auf 40 Prozent steigen.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Die USA und China sind die beiden größten Volkswirtschaften. Ein Ende der Pause träfe Lieferketten und Exporteure weltweit.',
      relatedTopics: ['aktien-laender-branchen'],
      relatedSymbols: ['sp500', 'hang-seng'],
      sources: [
        {
          label: 'tagesschau.de, 10.12.2026',
          url: 'https://www.tagesschau.de/wirtschaft/weltwirtschaft/usa-china-zollstreit-pause-trump-100.html',
        },
      ],
    },
  ],
}
