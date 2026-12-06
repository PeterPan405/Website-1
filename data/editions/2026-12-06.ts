import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-06.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-06 00:14 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-06',
  intro:
    'Mercedes-Benz sichert alle deutschen Werke, Anthropic steigt in den Nasdaq 100 auf, und die USA beschleunigen Energieprojekte.',
  top: [
    {
      headline: 'Mercedes-Benz einigt sich: Alle deutschen Werke bleiben erhalten',
      summary: [
        'Mercedes-Benz und die Beschäftigten haben sich im Streit um Sparpläne auf einen Kompromiss geeinigt. Zuletzt waren auch Werksschließungen in Deutschland im Gespräch gewesen.',
        'Diese Schließungen sind mit der Einigung vom Tisch. Beide Seiten nennen sie eine Einigung zu den Arbeitskosten, Details dazu liegen bisher nicht vor.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Eine Standortgarantie zeigt, dass Kostendruck in der Autoindustrie nicht automatisch zu Werksschließungen führt, wenn beide Seiten bei anderen Punkten nachgeben.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['mercedes-benz'],
      sources: [
        {
          label:
            'tagesschau.de, 05.12.2026, 18:24 Uhr: „Mercedes-Benz will alle deutschen Werke erhalten"',
          url: 'https://www.tagesschau.de/wirtschaft/unternehmen/mercedes-benz-werke-100.html',
        },
      ],
    },
    {
      headline: 'USA beschleunigen Genehmigungen für Energieprojekte',
      summary: [
        'US-Präsident Trump hat ein Gesetz unterschrieben, das Genehmigungsverfahren für Energieprojekte beschleunigen soll – gedacht vor allem für den steigenden Strombedarf durch Rechenzentren.',
        'Das Weiße Haus erwartet dadurch bis zu 251 Dollar weniger Stromkosten pro Haushalt und Jahr. Die unabhängige Rhodium Group rechnet nur mit 50 bis 78 Dollar bis zum Jahr 2040.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Zwei Schätzungen mit demselben Gesetz als Grundlage zeigen, wie stark Prognosen je nach Interesse und Zeithorizont der schätzenden Stelle auseinanderfallen können.',
      relatedTopics: ['rohstoffe'],
      relatedSymbols: ['nextera'],
      sources: [
        {
          label:
            'CNBC, 05.12.2026, 08:54 Uhr (Ortszeit): „Trump just signed a law to speed up energy projects. What it means for consumers and businesses"',
          url: 'https://www.cnbc.com/2026/12/05/baaja-permitting-law-energy-data-centers.html',
        },
      ],
    },
  ],
  further: [
    {
      headline:
        'Anthropic steigt in US-Auswahlindex auf, OpenAI wächst langsamer als geplant',
      summary: [
        'Der Nasdaq nimmt Anthropic zum 21. Dezember in seinen Auswahlindex Nasdaq 100 auf – nur gut einen Monat nach dessen Börsengang mit rund zwei Billionen Dollar Bewertung.',
        'Beim Konkurrenten OpenAI stockt dagegen laut einem Bericht des Wall Street Journal das Umsatzwachstum: Der hochgerechnete Jahresumsatz lag Ende November bei 50 Milliarden Dollar, rund 20 Prozent unter dem eigenen Ziel.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Die Aufnahme in einen großen Index löst automatische Käufe durch Indexfonds aus – unabhängig davon, ob Anleger das Unternehmen selbst für teuer oder günstig halten.',
      relatedTopics: ['aktie', 'etf'],
      relatedSymbols: ['nasdaq-100'],
      sources: [
        {
          label:
            'tagesschau.de, 04.12.2026, 14:26 Uhr: „Marktbericht: Aufnahme in den Nasdaq 100 – Ritterschlag für Anthropic"',
          url: 'https://www.tagesschau.de/wirtschaft/finanzen/mb-mittag-anthropic-100.html',
        },
      ],
    },
    {
      headline: 'Koalition einigt sich auf Nachbesserungen an der Pflegereform',
      summary: [
        'Die Regierungsfraktionen haben die geplante Pflegereform nach Protesten nachgebessert. Die Verhinderungspflege für pflegende Angehörige bleibt erhalten, wird aber begrenzt.',
        'Für den Pflegegrad 1 gibt es einen Aufschub bei den ursprünglich geplanten Einschnitten. Details zur Gegenfinanzierung nennt die Quelle nicht.',
      ],
      category: 'Vorsorge',
      whyItMatters:
        'Nachbesserungen an einer Sozialversicherung verschieben meist nur, wer die Kosten trägt – ohne die Gegenfinanzierung zu kennen, lässt sich nicht sagen, wer am Ende mehr zahlt.',
      relatedTopics: ['rente'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'tagesschau.de, 04.12.2026, 13:45 Uhr: „Koalition einigt sich auf Änderungen an Pflegereform"',
          url: 'https://www.tagesschau.de/inland/innenpolitik/koalition-aenderungen-pflegereform-100.html',
        },
      ],
    },
    {
      headline: 'Nvidia verzögert Quartalsbericht, Trump geht auf Distanz zu Huang',
      summary: [
        'Nvidia kann seinen Quartalsbericht nicht fristgerecht bei der SEC einreichen – erstmals seit 2006. Der Vorstand prüft seit dem 8. November die Beziehung von Konzernchef Jensen Huang zu einer früheren Managerin des Kunden Megaspeed.',
        'Huang hatte vor dem Senat eingeräumt, dass Nvidia-Chips illegal nach China gelangt seien. US-Präsident Trump sagte der „New York Times", er könne seine Unterstützung für Huang „sehr leicht" ändern. Auf der Prognosebörse Kalshi stieg die gehandelte Wahrscheinlichkeit eines Rücktritts bis März auf rund 33 Prozent.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein verpasster Quartalsbericht bei der SEC ist ein stärkeres Warnsignal als einzelne schlechte Nachrichten, weil es Zweifel an den eigenen internen Kontrollen des Unternehmens andeutet.',
      relatedTopics: ['aktie', 'anlegerpsychologie'],
      relatedSymbols: ['nvidia'],
      sources: [
        {
          label:
            'CNBC, 04.12.2026, 16:50 Uhr (Ortszeit): „Nvidia delays 10-Q report, investigates ex-sales chief for relationship with customer"',
          url: 'https://www.cnbc.com/2026/12/04/nvidia-says-quarterly-earnings-filing-will-be-delayed.html',
        },
        {
          label:
            'tagesschau.de, 04.12.2026, 15:27 Uhr: „Spionage-Affäre um Nvidia-Chef: Trump geht auf Distanz zu Huang"',
          url: 'https://www.tagesschau.de/ausland/amerika/trump-nvidia-huang-100.html',
        },
      ],
    },
  ],
}
