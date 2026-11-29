import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-11-29.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-11-29 00:11 UTC
 */
export const edition: DailyEdition = {
  date: '2026-11-29',
  intro:
    'Spanien wählt vorzeitig, der EU-Haushaltsgipfel scheitert, Dangotes Raffinerie geht an die Börse, ein Billigflieger ist insolvent.',
  top: [
    {
      headline: "Spaniens Wähler entscheiden heute über Sánchez' Zukunft im Amt",
      summary: [
        'Spanien wählt heute ein neues Parlament.',
        'Umfragen von El País sehen die konservative PP von Alberto Núñez Feijóo mit 31,4 Prozent vorn, vor den Sozialisten von Noch-Regierungschef Pedro Sánchez mit 29,1 Prozent. Für eine Mehrheit könnte die PP auf die rechtsextreme Vox angewiesen sein, die auf 17,9 Prozent kommt.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein Regierungswechsel in Madrid könnte Spaniens Kurs gegenüber den USA und China verändern und zeigen, ob Mitte-rechts-Parteien in Europa zunehmend mit der extremen Rechten regieren.',
      relatedTopics: ['aktien-laender-branchen', 'waehrungen-wechselkurse'],
      relatedSymbols: ['eur-usd'],
      sources: [
        {
          label:
            "CNBC, Meldung vom 27.11.2026, 13:00 Uhr GMT: „Spain's election could pull Madrid closer to Trump's Washington\"",
          url: 'https://www.cnbc.com/2026/11/27/spain-election-trump-sanchez.html',
        },
      ],
    },
    {
      headline: 'Nettozahler blockieren Einigung auf EU-Haushalt bis 2034',
      summary: [
        'Der EU-Gipfel zum künftigen Haushaltsrahmen ist ohne Ergebnis zu Ende gegangen.',
        'Ratspräsident António Costa hatte ein auf 1,58 Billionen Euro gekürztes Volumen vorgeschlagen. Sechs Nettozahler-Staaten fordern noch tiefere Einschnitte, die meisten anderen Mitgliedstaaten lehnen das ab. Die Gespräche sollen Mitte Dezember weitergehen, eine Einigung wird bis zum Jahresende angestrebt.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein geplatzter Dezember-Termin würde die Verhandlungen in das französische Präsidentschaftswahljahr 2027 schieben, in dem laut Macron selbst kaum noch politischer Spielraum für eine Einigung bliebe.',
      relatedTopics: ['staatsanleihe', 'schulden-und-kredit'],
      relatedSymbols: ['euro-stoxx-50'],
      sources: [
        {
          label:
            'CNBC, Meldung vom 27.11.2026, 14:12 Uhr GMT: „EU leaders fail to break $1.7 trillion budget deadlock as political pressure mounts"',
          url: 'https://www.cnbc.com/2026/11/27/eu-budget-2028-2034-deadlock.html',
        },
      ],
    },
    {
      headline: 'Dangote-Raffinerie startet größten Börsengang Afrikas',
      summary: [
        'Die nigerianische Dangote-Raffinerie geht an die Börse in Lagos.',
        'Beim Ausgabepreis von 525 Naira je Aktie ergibt sich laut einer Reuters-Berechnung eine Bewertung von rund 47 Milliarden Dollar. Anträge kamen nach Unternehmensangaben aus 120 Ländern, der Handelsstart ist für den 1. Dezember vorgesehen.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Die Anlage hat Westafrikas Treibstoffversorgung bereits spürbar unabhängiger von Importen aus dem kriegsgeplagten Nahen Osten gemacht – der Börsengang testet nun das Anlegervertrauen in afrikanische Industrieprojekte.',
      relatedTopics: ['boerse', 'rohstoffe'],
      relatedSymbols: ['brent'],
      sources: [
        {
          label:
            'CNBC, Meldung vom 28.11.2026: „Africa\'s richest man is taking his mega-refinery public in a blockbuster IPO"',
          url: 'https://www.cnbc.com/2026/11/28/dangote-refinery-oil-ipo-nigeria-africa-energy.html',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'Treibstoffkosten stürzen Norse Atlantic in die Insolvenz',
      summary: [
        'Die norwegische Billigfluggesellschaft Norse Atlantic hat Insolvenz angemeldet.',
        'Dem Unternehmen gelang es nach eigenen Angaben nicht, kurzfristig genug Finanzierung zu sichern. Die Kerosinpreise sind seit Kriegsbeginn im Iran laut IATA um fast 72 Prozent auf 155 Dollar je Barrel gestiegen. Alle Flüge sind gestrichen, der Ticketverkauf ist eingestellt.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Der Ausfall zeigt, wie schnell dünne Gewinnmargen im Flugverkehr kippen, wenn ein geopolitischer Schock die Treibstoffkosten binnen Monaten derart verteuert.',
      relatedTopics: ['schulden-und-kredit'],
      relatedSymbols: ['brent'],
      sources: [
        {
          label:
            'CNBC, Meldung vom 27.11.2026, 18:20 Uhr GMT: „Budget airline Norse Atlantic files for bankruptcy in Europe after failing to secure funding"',
          url: 'https://www.cnbc.com/2026/11/27/norse-atlantic-bankruptcy-fuel-costs.html',
        },
      ],
    },
    {
      headline:
        'Centcom weist iranische Behauptung über Angriff auf Flugzeugträger zurück',
      summary: [
        'Irans Marinechef erhob neue Vorwürfe gegen die USA im Golf.',
        'Er behauptete, der Flugzeugträger USS Abraham Lincoln sei am ersten Kriegstag getroffen worden. Das US-Zentralkommando Centcom nannte das eine erfundene Lüge und erklärte, der Verband sei nie angegriffen worden. Brent-Öl beendete am Freitag dennoch eine dreiwöchige Verlustserie und legte in der Woche rund drei Prozent zu.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Jede militärische Eskalation in der Straße von Hormus kann die bereits um rund ein Viertel gesunkenen Öl-Exporte aus dem Nahen Osten weiter einschränken und die erwartete Angebotsschwemme ausbremsen.',
      relatedTopics: ['rohstoffe'],
      relatedSymbols: ['brent', 'wti'],
      sources: [
        {
          label:
            'CNBC, Meldung vom 28.11.2026: „U.S. denies Iran claims over USS Abraham Lincoln strike and Hormuz tolls"',
          url: 'https://www.cnbc.com/2026/11/28/centcom-iran-abraham-lincoln-hormuz-tanker-claims.html',
        },
        {
          label:
            'CNBC, Meldung vom 28.11.2026: „The Iran war could shatter rising expectations of surplus oil supply in coming months"',
          url: 'https://www.cnbc.com/2026/11/28/oil-price-iran-war-strait-hormuz-surplus.html',
        },
      ],
    },
  ],
}
