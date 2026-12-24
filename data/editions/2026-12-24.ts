import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-24.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-24 00:12 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-24',
  intro:
    'USA und China verlängern die Handelspause, Dow und Dax erreichen neue Marken, und DAX-Konzerne stellen Rekorddividenden in Aussicht.',
  top: [
    {
      headline: 'USA und China verlängern ihre Handelspause um sechs Monate',
      summary: [
        'Die USA und China verlängern ihre Handelspause um sechs Monate. Die neue Frist läuft bis zum 10. Juli 2027. Das bestätigten beide Länder am Dienstagabend. US-Präsident Donald Trump prüft weiterhin ein Gesetz zu schärferen Exportkontrollen bei KI-Chips. Unterschrieben hat er es bisher nicht.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Die Finanzmärkte hatten eine Verlängerung der Handelspause bereits erwartet, weshalb die Reaktion an den Börsen verhalten ausfiel. Entscheidend für Technologiewerte bleibt, ob Trump das schärfere Exportkontrollgesetz unterschreibt.',
      relatedTopics: ['wie-funktioniert-der-markt', 'aktien-laender-branchen'],
      relatedSymbols: ['sp500', 'nasdaq-100'],
      sources: [
        {
          label:
            'CNBC, 23.12.2026, 22:12 Uhr GMT: „U.S., China extend trade truce by six months as Trump weighs AI chip export bill"',
          url: 'https://www.cnbc.com/2026/12/23/trump-china-trade-truce-extension-bessent-greer.html',
        },
        {
          label:
            'onvista, 23.12.2026, 22:40 Uhr, dpa-AFX: „ROUNDUP/Trump: Handelsstreit-Pause mit China sechs Monate verlängert"',
          url: 'https://www.onvista.de/news/2026/12-23-roundup-trump-handelsstreit-pause-mit-china-sechs-monate-verlaengert-0-10-26596585',
        },
      ],
    },
    {
      headline: 'Dow schließt über 50.000 Punkten, Dax über 26.000',
      summary: [
        'Die Wall Street schloss am Mittwoch im Plus. Der Dow Jones beendete den Handel über 50.000 Punkten. Der Dax schloss über der Marke von 26.000 Punkten. Es war der letzte Handelstag vor Weihnachten. Aktien aus dem Bereich Seltene Erden legten an der Wall Street zu.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein Kursindex wie der Dow zählt nur Punkte, ein Performanceindex wie der Dax rechnet ausgeschüttete Dividenden mit ein – ein Vergleich beider Schwellen sagt deshalb wenig über die tatsächliche Wertentwicklung.',
      relatedTopics: ['boerse', 'wie-funktioniert-der-markt'],
      relatedSymbols: ['dow-jones', 'dax'],
      sources: [
        {
          label:
            'Handelsblatt, 23.12.2026, 19:09 Uhr GMT: „Dow, S&P 500, Nasdaq: Wall Street schließt im Plus – Seltene-Erden-Aktien legen zu"',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/marktberichte/dow-sp-500-nasdaq-dow-jones-steigt-ueber-50.000-punkte-seltene-erden-aktien-legen-zu/100279949.html',
        },
        {
          label:
            'onvista, 23.12.2026, 21:34 Uhr, dpa-AFX: „ROUNDUP/Aktien New York Schluss: Weiter aufwärts - Dow über 50.000 Punkten"',
          url: 'https://www.onvista.de/news/2026/12-23-roundup-aktien-new-york-schluss-weiter-aufwaerts-dow-ueber-50-000-punkten-0-10-26596575',
        },
        {
          label:
            'Handelsblatt, 23.12.2026, 16:59 Uhr GMT: „Dax aktuell: Dax setzt seine Gewinnserie fort – und schließt über der 26.000-Punkte-Marke"',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/marktberichte/dax-aktuell-dax-setzt-gewinnserie-fort-und-schliesst-ueber-26.000-punkten/100279912.html',
        },
      ],
    },
    {
      headline: 'Wohnimmobilienpreise in Deutschland fallen erstmals seit zwei Jahren',
      summary: [
        'Wohnimmobilien wurden im dritten Quartal günstiger. Das meldet das Statistische Bundesamt für Deutschland. Häuser und Wohnungen kosteten damit weniger als ein Jahr zuvor. Es ist der erste Rückgang nach sieben Quartalen mit steigenden Preisen in Folge. In den Metropolen sanken die Preise besonders stark. Auf dem Land zogen sie dagegen teilweise an.',
      ],
      category: 'Geldanlage',
      whyItMatters:
        'Ein bundesweiter Durchschnittswert verdeckt, dass sich Metropolen und ländliche Regionen gegenläufig entwickeln – wer eine Immobilie als Geldanlage prüft, sollte den eigenen Standort betrachten und nicht die Schlagzeile.',
      relatedTopics: ['immobilien'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'tagesschau.de, 23.12.2026, 11:55 Uhr: „Statistisches Bundesamt: Wohnimmobilien verbilligen sich leicht"',
          url: 'https://www.tagesschau.de/wirtschaft/verbraucher/immobilienpreise-deutschland-statistisches-bundesamt-100.html',
        },
        {
          label:
            'Handelsblatt, 23.12.2026, 08:01 Uhr GMT: „Wohnimmobilien: Immobilienpreise in Deutschland fallen erstmals seit zwei Jahren"',
          url: 'https://www.handelsblatt.com/finanzen/immobilien/wohnimmobilien-immobilienpreise-in-deutschland-fallen-erstmals-seit-zwei-jahren/100279919.html',
        },
        {
          label:
            'WirtschaftsWoche, 23.12.2026, 08:59 Uhr: „Häuser und Wohnungen: Immobilienpreise sinken erstmals seit zwei Jahren"',
          url: 'https://www.wiwo.de/finanzen/immobilien/haeuser-und-wohnungen-immobilienpreise-sinken-erstmals-seit-zwei-jahren/100279918.html',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'DAX-Konzerne stellen für 2027 Rekorddividenden in Aussicht',
      summary: [
        'DAX-Unternehmen könnten 2027 so viel ausschütten wie nie zuvor. Das geht aus einer Prognose der DekaBank hervor. Die Fondsgesellschaft rechnet mit rund 58,4 Milliarden Euro Dividenden. Spitzenreiter bleibt demnach die Allianz. Eine zweite Quelle lag dafür bislang nicht vor.',
      ],
      category: 'Geldanlage',
      whyItMatters:
        'Eine Dividende ist nicht die einzige Form, wie Unternehmen Geld an Aktionäre zurückgeben – ein Aktienrückkauf wirkt wirtschaftlich ähnlich, verändert aber Kurs und Gewinn je Aktie anders als eine Ausschüttung.',
      relatedTopics: ['aktie', 'portfolio-aufbau'],
      relatedSymbols: ['dax', 'allianz'],
      sources: [
        {
          label:
            'tagesschau.de, 23.12.2026, 15:16 Uhr: „DAX-Aktionäre können auf Rekord-Dividenden hoffen"',
          url: 'https://www.tagesschau.de/wirtschaft/boerse/dividenden-rekord-dax-unternehmen-deka-100.html',
        },
      ],
    },
    {
      headline: 'PCE-Index der Fed sinkt im November nicht',
      summary: [
        'Der PCE-Index ist im November nicht gefallen. Das ist das von der US-Notenbank bevorzugte Inflationsmaß. Die Kernrate stieg sogar leicht an. Beide Werte liegen weiter klar über dem Ziel der Notenbank. Ein weiterer Zinsschritt gilt deshalb als so gut wie sicher.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Die Kernrate blendet schwankende Energie- und Lebensmittelpreise aus und gilt deshalb als verlässlicherer Trend als die Gesamtrate – steigt sie trotz stabiler Gesamtinflation, sieht die Notenbank das als Signal für anhaltenden Preisdruck.',
      relatedTopics: ['notenbanken-geldpolitik', 'inflation'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'Handelsblatt, 23.12.2026, 13:32 Uhr GMT: „PCE-Index: Wichtigstes Inflationsmaß der Fed sinkt nicht – Kern-Teuerung steigt sogar"',
          url: 'https://www.handelsblatt.com/finanzen/geldpolitik/pce-index-wichtigstes-inflationsmass-der-fed-sinkt-nicht/100279996.html',
        },
      ],
    },
  ],
}
