import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-16.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-16 00:19 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-16',
  intro:
    'US-Erzeugerpreise und Fed-Williams schüren Zinssorgen, Wall Street und Dax rutschen ab, VW streitet mit der IG Metall – und die EZB bekommt einen neuen Chef.',
  top: [
    {
      headline:
        'US-Erzeugerpreise sinken, Fed-Williams warnt vor weiteren Zinserhöhungen',
      summary: [
        'Die US-Erzeugerpreise fielen im November um 0,1 Prozent zum Vormonat, vor allem wegen günstigeren Benzins. Ohne Energie und Nahrungsmittel stieg die Kernrate dagegen um 0,4 Prozent, stärker als erwartet.',
        'New Yorks Fed-Präsident John Williams erklärte bei einem Zentralbanker-Symposium, weitere Zinsschritte im kommenden Jahr seien wahrscheinlich. Die US-Notenbank hatte ihren Leitzins erst vor rund einer Woche auf 4,00 bis 4,25 Prozent angehoben.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Eine anziehende Kernrate trotz sinkender Gesamtpreise zeigt, dass sich die Teuerung in andere Bereiche der Wirtschaft verlagert – genau die Art von Signal, die Notenbanken typischerweise nicht beruhigt, sondern zu weiterer Vorsicht bei Zinssenkungen veranlasst.',
      relatedTopics: ['notenbanken-geldpolitik', 'inflation'],
      relatedSymbols: ['dow-jones', 'eur-usd'],
      sources: [
        {
          label: 'CNBC, 15.12.2026, 15:45 Uhr',
          url: 'https://www.cnbc.com/2026/12/15/wholesale-prices-fell-0point1percent-in-november-but-core-excluding-food-and-energy-rose-0point4percent.html',
        },
        {
          label: 'CNBC, 15.12.2026, 20:34 Uhr',
          url: 'https://www.cnbc.com/2026/12/15/rate-hikes-ai-new-york-fed-williams.html',
        },
      ],
    },
    {
      headline: 'Dow Jones gibt gesamten Jahresgewinn ab, auch der Dax fällt',
      summary: [
        'Der Dow Jones schloss 1,6 Prozent schwächer bei 47.714 Punkten und hat damit sein komplettes Plus für 2026 eingebüßt. S&P 500 und Nasdaq gaben ebenfalls nach, anhaltende Sorgen um die KI-Branche überlagerten gute Oracle-Zahlen nur kurz.',
        'In Frankfurt verlor der Dax 0,9 Prozent auf 25.142 Punkte. Das Mannheimer ZEW-Institut senkte seine Wachstumserwartungen für Deutschland deutlicher als erwartet, zusätzlich belasteten die hohen amerikanischen Erzeugerpreise die Stimmung.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Wenn ein schwaches Konjunktursignal aus Deutschland auf ein Inflationssignal aus den USA trifft, verstärken sich zwei an sich getrennte Sorgen gegenseitig – das erklärt, warum die Reaktion an den Börsen stärker ausfiel als jede der beiden Meldungen für sich genommen.',
      relatedTopics: ['boerse'],
      relatedSymbols: ['dow-jones', 'dax'],
      sources: [
        {
          label: 'Handelsblatt, 15.12.2026, 20:23 Uhr',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/marktberichte/dow-sp-500-nasdaq-wall-street-schliesst-im-minus-dow-jones-gibt-gesamtem-jahresgewinn-ab/100277990.html',
        },
        {
          label: 'Handelsblatt, 15.12.2026, 17:13 Uhr',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/marktberichte/dax-aktuell-dax-schliesst-nach-schwachen-konjunkturdaten-im-minus/100277833.html',
        },
      ],
    },
    {
      headline: 'VW und IG Metall ohne Einigung über drei Werke',
      summary: [
        'Volkswagen und die IG Metall sind in Zwickau ohne Ergebnis aus der zweiten Verhandlungsrunde zum Weiterbetrieb der Werke Zwickau, Emden und Hannover gegangen. VW knüpft eine Fortführung an Nullrunden, Zulagenkürzungen und Einschnitte bei der 35-Stunden-Woche.',
        'Die Gewerkschaft wirft Volkswagen vor, die meisten Forderungen nicht konkretisiert zu haben. Die dritte Runde ist für den 7. Januar in Hannover angesetzt, danach endet die Friedenspflicht und Warnstreiks gelten als wahrscheinlich.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Wenn ein Autobauer den Weiterbetrieb einzelner Werke an dieselben Zugeständnisse knüpft, die er ohnehin in der Tarifrunde fordert, verschwimmt für die Belegschaft die Grenze zwischen einer Standortzusage und einem bloßen Verhandlungsdruckmittel.',
      relatedTopics: ['aktien-laender-branchen'],
      relatedSymbols: ['volkswagen'],
      sources: [
        {
          label: 'wallstreet-online, dpa-AFX, 15.12.2026',
          url: 'https://www.wallstreet-online.de/nachricht/21844248-roundup-ig-metall-vw-weiterbetrieb-werken-verhandeln',
        },
      ],
    },
    {
      headline: 'UnitedHealth hebt Gewinnziel für 2027 an, Umsatz enttäuscht',
      summary: [
        'UnitedHealth stellt für 2027 einen bereinigten Gewinn je Aktie von mindestens 23,50 Dollar in Aussicht, etwas mehr als Analysten erwartet hatten. Beim Umsatz peilt der Konzern mehr als 457 Milliarden Dollar an – weniger, als der Markt erhofft hatte.',
        'Die Ankündigung kam einen Tag vor dem heutigen Investorentag des Konzerns, auf dem UnitedHealthcare und Optum ihre Strategie für das kommende Jahr vorstellen. Die Aktie gab nachbörslich leicht nach.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein höherer Gewinn bei gleichzeitig schwächerem Umsatzausblick zeigt, worauf Anleger bei einer Prognose eigentlich achten sollten: Nicht jede einzelne Kennzahl bewegt sich in dieselbe Richtung, und welche davon den Kurs stärker bewegt, hängt davon ab, was der Markt zuvor erwartet hatte.',
      relatedTopics: ['aktien-laender-branchen'],
      relatedSymbols: ['unitedhealth'],
      sources: [
        {
          label: 'CNBC, 15.12.2026, 23:16 Uhr',
          url: 'https://www.cnbc.com/2026/12/15/unitedhealth-2027-financial-outlook.html',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'EU-Parlament wählt Hernández de Cos zum neuen EZB-Chef',
      summary: [
        'Das Europäische Parlament hat den Spanier Pablo Hernández de Cos zum künftigen Präsidenten der Europäischen Zentralbank gewählt. Er folgt auf Christine Lagarde, die ihr Amt zum 7. Februar 2027 abgibt, gut acht Monate vor dem regulären Ende ihrer Amtszeit.',
        'Hernández de Cos leitet seit 2025 die Bank für Internationalen Zahlungsausgleich und war zuvor Chef der spanischen Notenbank. Die EU-Staats- und Regierungschefs hatten sich bereits Ende November auf ihn verständigt, die Wahl im Parlament war ein weiterer vorgesehener Schritt vor seiner offiziellen Ernennung.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'An der Spitze der EZB wechseln nicht nur Namen, sondern mit ihnen auch Gewichtungen zwischen Preisstabilität und Wachstum – wer in den kommenden Jahren den Ton angibt, wird deshalb lange vor der ersten Zinsentscheidung unter neuer Führung bewertet.',
      relatedTopics: ['notenbanken-geldpolitik'],
      relatedSymbols: ['eur-usd'],
      sources: [
        {
          label: 'WirtschaftsWoche, 15.12.2026, 14:37 Uhr',
          url: 'https://www.wiwo.de/finanzen/boerse/neuer-ezb-praesident-welchen-kurs-schlaegt-pablo-hernandez-de-cos-ein/100273014.html',
        },
        {
          label: 'web.de, dpa, 26.11.2026',
          url: 'https://web.de/magazine/wirtschaft/eu-gipfel-spanier-hernandez-de-cos-ezb-chef-42987266',
        },
      ],
    },
  ],
}
