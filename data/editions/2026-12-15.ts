import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-15.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-15 01:37 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-15',
  intro:
    'Ifo kappt die Wachstumsprognose, Rekordjahr für Übernahmen, Gaspreis unter 70 Euro - und Oracle übertrifft die Erwartungen.',
  top: [
    {
      headline: 'Ifo-Ökonomen: Erholung bleibt schwach, Inflation zieht an',
      summary: [
        'Das ifo-Institut rechnet mit schwächerem Wachstum.',
        'Für 2026 erwarten die Forscher nur noch 1,2 Prozent, für 2027 ein Plus von 1,1 Prozent.',
        'Grund sind hohe Energiepreise, Niedrigwasser und ein schwacher Konsum.',
        'Gleichzeitig soll die Inflation 2027 auf 3,3 Prozent steigen.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Eine gesenkte Wachstumsprognose bei gleichzeitig steigender Inflation erschwert die Lage für die Geldpolitik, die Zinsentscheidung und Konjunkturstütze gegeneinander abwägen muss.',
      relatedTopics: ['inflation'],
      relatedSymbols: ['dax'],
      sources: [
        {
          label: 'tagesschau.de, 14.12.2026, 12:17 Uhr',
          url: 'https://www.tagesschau.de/wirtschaft/konjunktur/ifo-konjunkturprognose-winter-100.html',
        },
      ],
    },
    {
      headline: 'Rekordjahr für Übernahmen: Deutsche Firmen besonders gefragt',
      summary: [
        'Fusionen und Übernahmen erreichen 2026 einen Rekordwert.',
        'Der globale Investmentbanking-Umsatz stieg laut JPMorgan auf 98 Milliarden Dollar, den höchsten Stand seit 2021.',
        'Größter Einzeldeal war die Übernahme von TK Elevator durch Kone für 34,4 Milliarden Dollar.',
        'Deutschland war laut KPMG das beliebteste Übernahmeziel in der EU.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Wer ein Unternehmen übernimmt, zahlt oft einen Aufschlag auf den Börsenwert - ein Hinweis darauf, wie Anleger Übernahmeprämie und Marktzugang gegeneinander abwägen können.',
      relatedTopics: ['aktien-laender-branchen'],
      relatedSymbols: ['uber', 'dax'],
      sources: [
        {
          label: 'tagesschau.de, 14.12.2026, 06:28 Uhr',
          url: 'https://www.tagesschau.de/wirtschaft/unternehmen/fusionen-uebernahmen-jpmorgan-rekordjahr-100.html',
        },
      ],
    },
    {
      headline: 'Gaspreis rutscht auf tiefsten Stand seit September',
      summary: [
        'Der europäische Gaspreis ist unter 70 Euro gefallen.',
        'Der Terminkontrakt TTF rutschte am Montag auf 69,83 Euro je Megawattstunde, 6,5 Prozent weniger als am Freitag.',
        'Grund ist vor allem die schwächere Nachfrage aus Asien und mehr Flüssiggas aus den USA.',
        'Die europäischen Gasspeicher sind trotzdem so leer wie seit zehn Jahren nicht mehr.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein sinkender Gaspreis bei gleichzeitig knappen Speichern zeigt, dass nicht nur der Füllstand, sondern auch die weltweite Nachfrage über den Preis entscheidet.',
      relatedTopics: ['rohstoffe'],
      relatedSymbols: ['erdgas'],
      sources: [
        {
          label: 'Handelsblatt, 14.12.2026, 17:45 Uhr',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/devisen-rohstoffe/energie-preis-fuer-europaeisches-erdgas-faellt-erstmals-seit-september-unter-70-euro/100277726.html',
        },
        {
          label: 'wallstreet-online, 14.12.2026',
          url: 'https://www.wallstreet-online.de/nachricht/21836691-gaspreis-faellt-deutlich-china-kauft-gas-nachrichten-deutschland',
        },
      ],
    },
    {
      headline: 'Google baut KI-Agenten Gemini komplett um',
      summary: [
        'Google baut seinen KI-Agenten Gemini neu.',
        'Er soll künftig Anrufe tätigen, einkaufen und Postfächer verwalten.',
        'Damit tritt Google gegen Metas Muse und OpenAIs Dots an.',
        'Zum Start ist das in den USA, Kanada, Australien und Südkorea möglich.',
        'Nutzer sollen dem Agenten künftig ein eigenes Budget zuweisen können.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Je mehr Kaufentscheidungen ein Agent statt des Menschen trifft, desto wichtiger wird die Frage, wer am Ende für einen Fehlkauf haftet.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['alphabet'],
      sources: [
        {
          label: 'CNBC, 14.12.2026, 19:41 Uhr',
          url: 'https://www.cnbc.com/2026/12/14/google-gemini-ai-agent-redesign.html',
        },
      ],
    },
    {
      headline: 'Oracle übertrifft Erwartungen, Cloud-Umsatz springt um 80 Prozent',
      summary: [
        'Oracle hat die Erwartungen klar übertroffen.',
        'Der Cloud-Umsatz stieg im zweiten Quartal um 80 Prozent auf 14,3 Milliarden Dollar.',
        'Der Auftragsbestand sank dagegen leicht auf 638 Milliarden Dollar.',
        'Für das laufende Quartal stellte Oracle ein Umsatzwachstum von bis zu 40 Prozent in Aussicht.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein wachsender Umsatz bei gleichzeitig sinkendem Auftragsbestand zeigt, dass Anleger Wachstum und die Qualität der zugrunde liegenden Verträge getrennt betrachten sollten.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['oracle'],
      sources: [
        {
          label: 'CNBC, 14.12.2026, 23:51 Uhr',
          url: 'https://www.cnbc.com/2026/12/14/oracle-orcl-q2-earnings-report-2027.html',
        },
      ],
    },
  ],
  further: [],
}
