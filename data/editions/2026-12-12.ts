import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-12.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-12 00:28 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-12',
  intro:
    'Der Dax beendet eine schwache Woche, ein US-Vorsorgekonzern sperrt Kundenkonten, Berlin regelt die Spritpreise neu, und der Ölpreis bricht deutlich ein.',
  top: [
    {
      headline: 'Dax bremst Talfahrt, Wochenbilanz bleibt klar negativ',
      summary: [
        'Der Dax schließt den Freitag mit 25.315,60 Punkten, ein Minus von 1,13 Prozent. Zwischenzeitlich war der Index unter seine 200-Tage-Linie gerutscht.',
        'Über die Woche steht ein Verlust von rund 2,3 Prozent, nach Sorgen um die Schuldenfinanzierung von KI-Konzernen und weitere Zinsschritte der US-Notenbank. Auch von der EZB wird kommende Woche eine Zinsanhebung erwartet.',
        'An der Wall Street stabilisierten sich die Kurse am Freitag, der Nasdaq 100 legte zum europäischen Handelsschluss fast zwei Prozent zu.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Die Woche zeigt, wie eng Geldpolitik und die Finanzierung einzelner Branchen wie der KI-Infrastruktur inzwischen zusammenhängen.',
      relatedTopics: ['aktien-laender-branchen', 'risiko-und-rendite'],
      relatedSymbols: ['dax', 'mdax', 'nasdaq-100'],
      sources: [
        {
          label: 'onvista.de (dpa-AFX), 11.12.2026',
          url: 'https://www.onvista.de/news/2026/12-11-leitindex-grenzt-verluste-ein-wochenbilanz-klar-negativ-41121301-19-26590924',
        },
        {
          label: 'onvista.de (dpa-AFX), 11.12.2026',
          url: 'https://www.onvista.de/news/2026/12-11-aktien-frankfurt-schluss-dax-bremst-die-talfahrt-miese-wochenbilanz-0-10-26590932',
        },
      ],
    },
    {
      headline: 'Technikausfall bei Principal Financial sperrt US-Vorsorgekonten',
      summary: [
        'Nach verdächtigen Aktivitäten Anfang Dezember hat Principal Financial seine Kundenportale vom Netz genommen. Firmen wie American Express, McCormick und Fidelity National Financial berichten seither von gesperrten 401(k)-Konten.',
        'Principal verwaltete Ende 2025 rund 625 Milliarden Dollar für 11,3 Millionen Vorsorgeberechtigte. Weil Principal nicht die gesetzlich vorgesehene Vorankündigung gab, reichten Kläger eine Sammelklage ein.',
      ],
      category: 'Vorsorge',
      whyItMatters:
        'Der Fall zeigt, wie abhängig die private Altersvorsorge in den USA von der Technik einzelner Verwalter ist.',
      relatedTopics: ['rente', 'einlagensicherung'],
      relatedSymbols: [],
      sources: [
        {
          label: 'CNBC, 11.12.2026',
          url: 'https://www.cnbc.com/2026/12/11/principal-401k-outage-company-notices.html',
        },
        {
          label: 'CNBC, 09.12.2026',
          url: 'https://www.cnbc.com/2026/12/09/principal-outage-account-access.html',
        },
      ],
    },
    {
      headline:
        'Bundestag beschließt Spritpreisdeckel, Tankrabatt endet zum Jahreswechsel',
      summary: [
        'Der Bundestag hat die gesetzliche Grundlage für einen Spritpreisdeckel beschlossen, der Bundesrat berät am 18. Dezember. Zugleich enden zum Jahreswechsel der Tankrabatt und die 12-Uhr-Regel für Tankstellen.',
        'Das RWI schätzt den Effekt des Deckels auf nur rund einen Cent pro Liter. Wirtschaftsministerin Katherina Reiche nannte ihn einen befristeten Markteingriff, keine Entlastung wie den Tankrabatt.',
      ],
      category: 'Steuern & Recht',
      whyItMatters:
        'Der Fall zeigt den Unterschied zwischen einer direkten Entlastung und einem indirekten Markteingriff, der laut RWI deutlich wirkungsärmer ausfällt.',
      relatedTopics: ['budget-und-sparquote', 'rohstoffe'],
      relatedSymbols: ['brent', 'wti'],
      sources: [
        {
          label: 'tagesschau.de, 11.12.2026',
          url: 'https://www.tagesschau.de/wirtschaft/verbraucher/tankpreisdeckel-faq-100.html',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'Ölpreis bricht nach Netanjahu-Ablösung und Kongress-Votum ein',
      summary: [
        'Der Ölpreis ist am Freitag um rund fünf Prozent gefallen, Brent auf 85,70 Dollar, WTI auf 77,81 Dollar je Barrel. Gadi Eisenkot hat Benjamin Netanyahu als israelischer Ministerpräsident abgelöst.',
        'Das US-Repräsentantenhaus stimmte mit 213 zu 208 Stimmen für eine Resolution gegen nicht autorisierte Kampfeinsätze gegen Iran. Die Straße von Hormus bleibt nach Einschätzung von Analysten weiter ungesichert.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Der Rückgang zeigt, wie viel politische Risikoprämie seit Februar im Ölpreis steckte – und wie schnell sie bei neuer Eskalation zurückkommen kann.',
      relatedTopics: ['rohstoffe', 'geldsystem'],
      relatedSymbols: ['brent', 'wti'],
      sources: [
        {
          label: 'wallstreet-online.de, 11.12.2026',
          url: 'https://www.wallstreet-online.de/nachricht/21825050-politische-erdbeben-netanjahu-entmachtet-republikaner-stimmen-gegen-trump-oelpreis-stuerzt-ab',
        },
        {
          label: 'CNBC, 11.12.2026',
          url: 'https://www.cnbc.com/2026/12/11/iran-oil-trump-blockade-strait-hormuz.html',
        },
      ],
    },
    {
      headline: 'Trump: Putin stimmt Weihnachtswaffenruhe in der Ukraine zu',
      summary: [
        'Donald Trump erklärt, Wladimir Putin habe zwei Kampfpausen zugesagt: über den Jahreswechsel und rund um das orthodoxe Weihnachtsfest Anfang Januar.',
        'Über eine dritte, kürzere Pause kurz vor Weihnachten wird noch verhandelt. Wolodymyr Selenskyj signalisierte nach einem Telefonat mit Trump öffentlich Unterstützung, nannte aber keine eigenen Bedingungen.',
        'Parallel wurde ein Gefangenenaustausch mit insgesamt 3404 Menschen abgeschlossen, je 1702 je Seite. Eine ähnliche Waffenruhe im Mai hielt nach Angaben der Quellen nur wenige Tage.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Geopolitische Ankündigungen dieser Art bewegen Rohstoff- und Aktienmärkte oft schon vor jeder militärischen Veränderung – und können sich ebenso schnell wieder umkehren.',
      relatedTopics: ['geldsystem', 'waehrungen-wechselkurse'],
      relatedSymbols: ['dax', 'euro-stoxx-50'],
      sources: [
        {
          label: 'CNBC, 11.12.2026',
          url: 'https://www.cnbc.com/2026/12/11/trump-putin-russia-ceasefire-ukraine.html',
        },
        {
          label: 'onvista.de (dpa-AFX), 11.12.2026',
          url: 'https://www.onvista.de/news/2026/12-11-roundup-ukraine-krieg-auch-selenskyj-unterstuetzt-waffenruhen-0-10-26590995',
        },
      ],
    },
  ],
}
