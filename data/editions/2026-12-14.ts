import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-14.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-14 00:17 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-14',
  intro:
    'Die EZB steuert auf einen Zinsschritt zu, Anleihezinsen fallen schon. Dazu ein Handelsabkommen beim G20-Treffen, eine gestützte Bank und Oracle-Zahlen.',
  top: [
    {
      headline: 'EZB steuert auf eigenen Zinsschritt zu, Anleihezinsen fallen schon',
      summary: [
        'Die US-Notenbank hat den Leitzins am 9. Dezember einstimmig um 0,25 Punkte auf 4,00 bis 4,25 Prozent angehoben. Für 2027 erwarten die Mitglieder im Schnitt zwei weitere Schritte, acht von achtzehn sogar drei.',
        'Bundesbankchef Joachim Nagel hatte schon am 8. Dezember einen weiteren EZB-Zinsschritt für diesen Monat als wahrscheinlich bezeichnet, an den Märkten wird für diese Woche eine Anhebung auf 2,75 Prozent erwartet.',
        'Seit Oktober ist die Rendite zehnjähriger US-Staatsanleihen von 5,3 auf unter 5 Prozent gefallen, die zehnjähriger Bundesanleihen von 3,6 auf rund 3,1 Prozent – trotz steigender Leitzinsen.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Fallende Anleiherenditen bei gleichzeitig steigenden Leitzinsen gelten als Signal, dass Anleger für die Jahre danach eher eine Abkühlung als dauerhaft hohe Inflation einpreisen.',
      relatedTopics: ['notenbanken-geldpolitik', 'staatsanleihe'],
      relatedSymbols: ['dax', 'euro-stoxx-50'],
      sources: [
        {
          label:
            'Handelsblatt: Warum die Anleihemärkte die höheren Leitzinsen honorieren',
          url: 'https://www.handelsblatt.com/finanzen/anlagestrategie/kolumnen/geldanlage-warum-die-anleihemaerkte-die-hoeheren-leitzinsen-honorieren/100275104.html',
        },
        {
          label:
            'Goldreporter: Fed-Zinsentscheid im Dezember 2026 – Zinserhöhungen 2027 in Sicht',
          url: 'https://www.goldreporter.de/fed-zinsentscheid-dezember-2026-zinserhoehungen-2027/fed/263696/',
        },
      ],
    },
    {
      headline:
        'USA unterzeichnen beim G20-Treffen in Florida Handelsabkommen mit Vietnam',
      summary: [
        'Beim zweitägigen G20-Treffen im US-amerikanischen Doral wird am Montag ein Handelsabkommen zwischen den USA und Vietnam unterzeichnet. Zahlen zu Zöllen oder Handelsvolumen wurden bislang nicht genannt.',
        'Für Dienstagabend ist ein gemeinsames Abendessen mit Chinas Präsident Xi Jinping angesetzt, das vierte persönliche Treffen der beiden in diesem Jahr nach einem Mittagessen im November in Shenzhen.',
        'Der Handelswaffenstillstand zwischen den USA und China läuft am 10. Januar 2027 aus, eine Bestätigung der von US-Seite erwarteten Verlängerung liegt aus Peking bislang nicht vor.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein unterzeichnetes Abkommen mit Vietnam und ein viertes Treffen mit Xi Jinping zeigen, dass die US-Handelspolitik gegenüber Asien in Bewegung bleibt, auch wenn konkrete Ankündigungen zu China noch fehlen.',
      relatedTopics: ['waehrungen-wechselkurse'],
      relatedSymbols: [],
      sources: [
        {
          label: 'CNBC: Trump expected to sign Vietnam trade deal, meet Xi at G20 summit',
          url: 'https://www.cnbc.com/2026/12/12/trump-expected-to-sign-vietnam-trade-deal-meet-xi-at-g20-summit.html',
        },
      ],
    },
    {
      headline: 'Dollar gewinnt siebte Woche in Folge, längste Serie seit Ende 2024',
      summary: [
        'Der Dollar hat in der vergangenen Woche zum siebten Mal in Folge zugelegt, der Bloomberg Dollar Spot Index stieg um 0,1 Prozent. Das ist die längste wöchentliche Gewinnserie seit der Rally nach der US-Wahl 2024.',
        'Der Euro notiert bei rund 1,078 Dollar. Analysten nennen steigende Zinserwartungen für die Fed im Jahr 2027 sowie erhöhte Nachfrage nach sicheren Häfen als Gründe für die Dollar-Stärke.',
        'Die Deutsche Bank sieht laut Handelsblatt ein Muster, das an die Zeit vor dem Platzen der Dotcom-Blase vor rund 25 Jahren erinnere, ohne dafür konkrete Kennzahlen zu nennen.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Eine siebenwöchige Dollar-Gewinnserie verteuert für europäische Unternehmen Einkäufe und Kredite in Dollar spürbar gegenüber dem Stand von Oktober.',
      relatedTopics: ['waehrungen-wechselkurse'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'Handelsblatt: Anhaltende Dollar-Rally löst Sorgen unter Marktexperten aus',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/devisen-rohstoffe/devisenmarkt-anhaltende-dollar-rally-loest-sorgen-unter-marktexperten-aus/100277003.html',
        },
      ],
    },
    {
      headline:
        'Einlagensicherungsfonds stützt Münchner Merkur Privatbank mit 175 Millionen Euro',
      summary: [
        'Der Einlagensicherungsfonds der deutschen Banken stützt die Merkur Privatbank in München mit 175 Millionen Euro an Ausfallbürgschaften und Garantien, wie die Bank am Sonntagabend mitteilte.',
        'Die Summe deckt Abschreibungen auf Bauträger-Projekte von 146 Millionen Euro ab. Als Ursache nennt die Bank verschlechterte Immobilienmärkte und steigende Ausfallraten bei Bauträgern in diesem Jahr.',
        'Zusätzlich zur Fondshilfe schießen die Großaktionäre der Bank nach eigenen Angaben Geld „in substanziellem Umfang“ nach. Für 2026 rechnet die Bank dennoch mit einem positiven Gesamtjahresergebnis.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Eine Stützung durch den Einlagensicherungsfonds greift schon vor einer Schieflage, die die gesetzliche Einlagensicherung berühren würde – ein Frühwarnzeichen für die Lage im Immobilienfinanzierungsgeschäft.',
      relatedTopics: ['einlagensicherung', 'immobilien'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'Handelsblatt: Probleme im Immobiliengeschäft – Merkur Bank in München wird gestützt',
          url: 'https://www.handelsblatt.com/finanzen/banken-versicherungen/banken-probleme-im-immobiliengeschaeft-merkur-bank-in-muenchen-wird-gestuetzt/100277422.html',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'Oracle meldet heute Quartalszahlen, Umsatz soll stark wachsen',
      summary: [
        'Oracle veröffentlicht die Zahlen zum zweiten Geschäftsquartal heute nach Börsenschluss, die Telefonkonferenz beginnt laut eigener Ankündigung um 23 Uhr deutscher Zeit.',
        'Analysten erwarten einen Umsatz von rund 21,3 Milliarden Dollar nach 16,06 Milliarden im Vorjahr, beim bereinigten Gewinn je Aktie dagegen einen Rückgang von 2,26 auf 1,89 Dollar.',
        'Der Optionsmarkt preist einen möglichen Kursausschlag von bis zu 14,9 Prozent ein, gut 60 Prozent der gehandelten Kontrakte entfallen auf Call-Optionen.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Wachsender Umsatz bei sinkendem Gewinn je Aktie würde auf steigende Kosten für den Ausbau von Cloud- und Rechenzentrumskapazitäten hindeuten, ein Muster, das auch andere Technologiewerte zeigen.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['oracle', 'caterpillar'],
      sources: [
        {
          label:
            'Oracle Investor Relations: Oracle Sets the Date for its Second Quarter Fiscal Year 2027 Earnings Announcement',
          url: 'https://investor.oracle.com/investor-news/news-details/2026/Oracle-Sets-the-Date-for-its-Second-Quarter-Fiscal-Year-2027-Earnings-Announcement/default.aspx',
        },
        {
          label:
            'wallstreet-online: Zahlenkracher vor Weihnachten – Oracle, Micron, Nike: Quartalssaison nochmal richtig heiß',
          url: 'https://www.wallstreet-online.de/nachricht/21821036-zahlenkracher-weihnachten-oracle-micron-nike-quartalssaison-nochmal-richtig-heiss',
        },
      ],
    },
  ],
}
