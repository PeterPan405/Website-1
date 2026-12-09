import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-09.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-09 04:26 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-09',
  intro:
    'Karlsruhe kippt die Verlustverrechnung bei Aktien, die Fed entscheidet über die Zinsen, und Samsung kauft einen US-Kühlspezialisten.',
  top: [
    {
      headline: 'Bundesverfassungsgericht kippt Verlustverrechnung bei Aktien',
      summary: [
        'Das Bundesverfassungsgericht hat die eingeschränkte Verrechnung von Aktienverlusten für verfassungswidrig erklärt. Bisher dürfen Verluste aus Aktienverkäufen nur mit Gewinnen aus Aktienverkäufen verrechnet werden. Der Gesetzgeber muss spätestens bis zum 31. Dezember 2027 eine neue Regel schaffen. Bis dahin gilt die bisherige Vorschrift weiter, längstens für Kapitalerträge bis zu diesem Datum.',
      ],
      category: 'Steuern & Recht',
      whyItMatters:
        'Die Entscheidung kann die steuerliche Behandlung von Aktienverlusten für Millionen Privatanleger verändern, sobald der Gesetzgeber nachbessert.',
      relatedTopics: ['sparerpauschbetrag', 'aktie'],
      relatedSymbols: ['dax'],
      sources: [
        {
          label:
            'tagesschau.de: Aktiengewinne versteuern: Bundesverfassungsgericht kippt Verlustverrechnung',
          url: 'https://www.tagesschau.de/wirtschaft/verbraucher/aktiengewinne-versteuern-bundesverfassungsgericht-100.html',
        },
        {
          label:
            'WirtschaftsWoche: Bundesverfassungsgericht kippt enge Steuerregel für Anleger',
          url: 'https://www.wiwo.de/finanzen/steuern-recht/verlust-aus-aktienverkauf-bundesverfassungsgericht-kippt-enge-steuerregel/100276023.html',
        },
      ],
    },
    {
      headline:
        'Tesla einziger Verlierer der Magnificent Seven nach gescheiterter SpaceX-Fusion',
      summary: [
        'Der Dow Jones stieg am Dienstag um 0,6 Prozent, der S&P 500 um 0,5 Prozent. Von den Magnificent Seven legten fast alle zu, Microsoft führte mit vier Prozent. Nur Tesla fiel weiter, um 0,9 Prozent, nach einem Einbruch um 10,4 Prozent am Montag. Grund ist das Scheitern der geplanten Fusion mit SpaceX.',
        'Die US-Notenbank entscheidet heute über die Leitzinsen. Analysten erwarten überwiegend eine Anhebung um 25 Basispunkte. Am Donnerstag folgt die erste Schätzung zur US-Inflation im November.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Der Zinsentscheid der Fed bestimmt, wie teuer Kredite bleiben und wie attraktiv Anleihen im Vergleich zu Aktien sind.',
      relatedTopics: ['notenbanken-geldpolitik'],
      relatedSymbols: ['tesla', 'sp500'],
      sources: [
        {
          label:
            'Handelsblatt: US-Börsen schließen im Plus – Tesla-Aktie verliert aber weiter',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/marktberichte/dow-sp-500-nasdaq-us-boersen-schliessen-im-plus-tesla-aktie-verliert-aber-weiter/100276054.html',
        },
        {
          label:
            'FAZ: Analysten erwarten Zinserhöhung der US-Notenbank um 25 Basispunkte',
          url: 'https://www.faz.net/aktuell/finanzen/fed-zinsentscheid-analysten-erwarten-erhoehung-um-25-basispunkte-accg-201751660.html',
        },
      ],
    },
    {
      headline:
        'China: Inflation schwächt sich ab, Erzeugerpreise fallen im Monatsvergleich',
      summary: [
        'Chinas Verbraucherpreise stiegen im November um 0,6 Prozent, nach 0,7 Prozent im Oktober. Die Erzeugerpreise lagen 5,3 Prozent über dem Vorjahr, nach 5,7 Prozent im Oktober. Im Monatsvergleich fielen sie um 0,3 Prozent. Ein Ökonom von Pinpoint Asset Management warnt vor einer Rückkehr der Erzeugerpreis-Deflation im kommenden Jahr.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Fallende Erzeugerpreise drücken die Gewinnmargen chinesischer Industriebetriebe und wirken als Frühindikator für die Preismacht der Unternehmen.',
      relatedTopics: ['inflation'],
      relatedSymbols: [],
      sources: [
        {
          label:
            "CNBC: China's inflation boost is losing steam as economists warn of return to producer deflation",
          url: 'https://www.cnbc.com/2026/12/09/china-inflation-consumer-demand-producer-prices-.html',
        },
      ],
    },
  ],
  further: [
    {
      headline:
        'Audi: Neckarsulm bleibt vorerst, Betriebsrat warnt vor bis zu 12.500 Jobs',
      summary: [
        'Audis Aufsichtsrat hat einstimmig ein eigenes Werk in den USA gebilligt, vorbehaltlich der Zustimmung des VW-Konzernaufsichtsrats, der an diesem Donnerstag berät. Neckarsulm soll ein elektrisches Volumenmodell bekommen, wenn die Kosten dort deutlich sinken. Die Arbeitnehmerseite warnt laut Börsen-Zeitung vor bis zu 12.500 gefährdeten Stellen in Deutschland.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Die Entscheidung zeigt, wie Autobauer neue Werke im Ausland gegen Kostensenkungen an deutschen Standorten abwägen – mit direkten Folgen für Beschäftigung und Aktienkurs.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['volkswagen'],
      sources: [
        {
          label:
            'tagesschau.de: Entscheidung bei Audi – Neckarsulm bleibt, es könnten aber viele Jobs wegfallen',
          url: 'https://www.tagesschau.de/wirtschaft/unternehmen/audi-286.html',
        },
        {
          label: 'Börsen-Zeitung: Audi signalisiert Perspektive für Neckarsulm',
          url: 'https://www.boersen-zeitung.de/unternehmen-branchen/audi-signalisiert-perspektive-fuer-neckarsulm',
        },
      ],
    },
    {
      headline: 'Samsung kauft US-Kühlspezialisten Modexus für 14,5 Milliarden Dollar',
      summary: [
        'Samsung Electronics übernimmt den US-Kühlsystem-Hersteller Modexus Solutions vollständig für rund 14,5 Milliarden Dollar. Das Unternehmen betreibt 29 Fertigungsstandorte in zehn Ländern und stellt Kühltechnik für Rechenzentren her. Die Samsung-Aktie fiel nach der Ankündigung um 2,5 Prozent, die Modexus-Aktie stieg nachbörslich um mehr als 23 Prozent.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Der Kauf zeigt, wie stark große Technologiekonzerne derzeit in die Infrastruktur rund um KI-Rechenzentren investieren, auch außerhalb ihres Kerngeschäfts.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['samsung'],
      sources: [
        {
          label:
            'CNBC: Samsung shares fall after $14.5 billion Modexus buyout deal to expand AI cooling business',
          url: 'https://www.cnbc.com/2026/12/09/samsung-modexus-data-center-ai-cooling-.html',
        },
      ],
    },
  ],
}
