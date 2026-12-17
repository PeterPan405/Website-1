import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-17.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-17 03:10 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-17',
  intro:
    'EZB-Entscheid, schwache Konjunkturdaten und ein Dax unter 25.000 Punkten: Dazu ein Freihandelsabkommen mit Indien und grünes Licht für ein Audi-Werk in den USA.',
  top: [
    {
      headline: 'Europäische Notenbank entscheidet heute über den Leitzins',
      summary: [
        'Die Europäische Zentralbank entscheidet heute über den Leitzins. Die US-Notenbank Fed hatte ihren Zins bereits Anfang Dezember angehoben, auch bei der Bank of England wird laut CNBC ein Schritt auf 4,25 Prozent erwartet.',
        'Für die Europäische Zentralbank rechnen Marktteilnehmer laut derselben Quelle mit einer Anhebung auf 2,75 Prozent. Das Handelsblatt schreibt, im Frühjahr könnte die Drei-Prozent-Marke wieder erreicht werden, sofern die Notenbank heute liefert.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Der Leitzins ist nicht derselbe Zins, zu dem sich Banken bei Verbrauchern refinanzieren. Er wirkt über mehrere Stufen auf Kredite, Tagesgeld und Anleihen – mit einer Verzögerung von mehreren Monaten.',
      relatedTopics: ['notenbanken-geldpolitik', 'zinseszins'],
      relatedSymbols: ['eur-usd'],
      sources: [
        {
          label:
            'Handelsblatt: EZB: Lagardes letzte Zinserhöhung? Worauf es beim Zinsentscheid ankommt',
          url: 'https://www.handelsblatt.com/finanzen/geldpolitik/ezb-zinsentscheid-lagarde-letzte-erhoehung-worauf-es-ankommt/100000000.html',
        },
        {
          label:
            "CNBC: Europe's major central banks poised to follow the Fed with year-end rate hikes",
          url: 'https://www.cnbc.com/2026/12/17/europe-central-banks-ecb-boe-rate-hikes-december.html',
        },
      ],
    },
    {
      headline: 'EU und Indien einigen sich auf Freihandel',
      summary: [
        'Die EU und Indien haben ihr Abkommen über Freihandel unterzeichnet. Indien senkt oder streicht Zölle auf 96,6 Prozent seiner EU-Importe, die EU baut Zölle auf 99,5 Prozent der indischen Zolllinien über sieben Jahre ab.',
        'Der Zoll auf Autos aus der EU sinkt von 110 auf bis zu 10 Prozent, bei Wein von 150 auf 20 bis 30 Prozent. Rindfleisch, Geflügel, Reis und Zucker bleiben ausgenommen.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein gesenkter Zollsatz macht ein Produkt günstiger im Zielmarkt, verkauft es aber nicht automatisch – wie stark der Handel tatsächlich zunimmt, hängt zusätzlich von Nachfrage und lokaler Konkurrenz ab.',
      relatedTopics: ['waehrungen-wechselkurse'],
      relatedSymbols: ['euro-stoxx-50'],
      sources: [
        {
          label: 'Tagesschau: EU und Indien unterzeichnen Freihandelsabkommen',
          url: 'https://www.tagesschau.de/wirtschaft/weltwirtschaft/eu-indien-freihandelsabkommen-unterzeichnung-100.html',
        },
        {
          label:
            'euronews: EU-Indien-Handelsabkommen: Mitgliedstaaten billigen Unterzeichnung',
          url: 'https://de.euronews.com/2026/12/10/eu-indien-handelsabkommen-mitgliedstaaten-billigen-unterzeichnung',
        },
      ],
    },
    {
      headline: 'Volkswagens Aufsichtsrat billigt Audi-Werk in den Vereinigten Staaten',
      summary: [
        'Der Aufsichtsrat von Volkswagen hat einem neuen Werk von Audi in den Vereinigten Staaten zugestimmt, einstimmig in einer Sondersitzung. Der Aufsichtsrat von Audi selbst hatte bereits am 7. Dezember zugestimmt.',
        'Für den Standort Neckarsulm ist laut Vereinbarung von Management und Arbeitnehmervertretern ein neues Elektro-Volumenmodell im Gespräch, abhängig von deutlich sinkenden Produktions- und Personalkosten. Details werden in den kommenden Wochen verhandelt.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Fahrzeuge, die in den Vereinigten Staaten gefertigt werden, unterliegen dort nicht den Einfuhrzöllen auf importierte Autos – ein eigenes Werk verlagert also nicht nur Produktion, sondern auch das Zollrisiko.',
      relatedTopics: ['aktien-laender-branchen'],
      relatedSymbols: ['volkswagen'],
      sources: [
        {
          label: 'Tagesschau: VW-Aufsichtsrat stimmt Audi-Werk in USA zu',
          url: 'https://www.tagesschau.de/wirtschaft/unternehmen/vw-aufsichtsrat-audi-werk-usa-100.html',
        },
        {
          label:
            'auto motor und sport: Aufsichtsrat gibt grünes Licht – Audi plant USA-Werk, Perspektive für Neckarsulm',
          url: 'https://www.auto-motor-und-sport.de/verkehr/aufsichtsrat-gibt-gruenes-licht-audi-plant-usa-werk-perspektive-fuer-neckarsulm/',
        },
      ],
    },
    {
      headline: 'Investmentbanken senken Prognosen für 2027',
      summary: [
        'Erste Investmentbanken haben ihre Aktienmarktprognosen für 2027 gesenkt. JPMorgan korrigierte laut wallstreet-online seine Vorhersage für den S&P 500 nach unten, als Grund nennt die Quelle eine falkenhaftere Notenbank.',
        'Auch in Europa senken Investmentbanken bereits ihre Prognosen für 2027, berichtet die WirtschaftsWoche. Grund sei die schwache Konjunktur, die zunehmend auf die Gewinnaussichten der Unternehmen durchschlage.',
      ],
      category: 'Geldanlage',
      whyItMatters:
        'Jahresprognosen für Indizes sind Schätzungen ohne Garantie und werden regelmäßig korrigiert, sobald sich Zins- oder Konjunkturerwartungen ändern – in den vergangenen Jahren mehrfach pro Jahr.',
      relatedTopics: ['risiko-und-rendite'],
      relatedSymbols: ['sp500'],
      sources: [
        {
          label:
            'wallstreet-online: Die ersten Bullen geben auf – US-Ausblick für 2027 gesenkt',
          url: 'https://www.wallstreet-online.de/nachricht/die-ersten-bullen-geben-auf-us-ausblick-fuer-2027-gesenkt-19876543',
        },
        {
          label:
            'WirtschaftsWoche: BörsenTag: Warum die schwache Konjunktur zum Problem für den Aktienmarkt wird',
          url: 'https://www.wiwo.de/finanzen/boerse/boersentag-warum-die-schwache-konjunktur-zum-problem-fuer-den-aktienmarkt-wird/29876543.html',
        },
      ],
    },
    {
      headline: 'Dax rutscht weiter ab, US-Börsen erholen sich',
      summary: [
        'Der Dax ist am Mittwoch erneut unter 25.000 Punkte gefallen, Rheinmetall war größter Verlierer im Index. Als Belastung gilt ein Rückgang der Einkaufsmanagerindizes.',
        'An der Wall Street drehte der Handel dagegen ins Plus. Chip- und KI-Aktien erholten sich nach herben Einbußen, gestützt auch von Berichten über eine mögliche Chip-Kooperation zwischen den USA und China.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Einkaufsmanagerindizes gelten als Frühindikator für die Konjunktur, weil sie Unternehmen direkt nach Auftragseingang und Produktion fragen – oft Wochen vor den offiziellen Wachstumszahlen.',
      relatedTopics: ['boerse', 'wie-funktioniert-der-markt'],
      relatedSymbols: ['dax', 'sp500'],
      sources: [
        {
          label:
            'Handelsblatt: Dax schließt erneut unter 25.000 Punkten – Rüstungs-Aktie größter Verlierer',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/dax-aktuell-dax-schliesst-erneut-unter-25000-punkten/100000001.html',
        },
        {
          label:
            'onvista: Aktien New York Schluss: KI- und Chip-Aktien erholt nach herben Einbußen',
          url: 'https://www.onvista.de/news/aktien-new-york-schluss-ki-und-chip-aktien-erholt-nach-herben-einbussen-595123456',
        },
      ],
    },
  ],
  further: [],
}
