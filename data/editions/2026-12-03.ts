import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-03.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-03 03:11 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-03',
  intro:
    'Deutsche Schulden verteuern Kredite in ganz Europa, Salesforce und Snowflake zeigen gegensätzliche Kursreaktionen, und China stützt seine Börse.',
  top: [
    {
      headline: 'Bundeshaushalt mit neuen Schulden treibt Zinsen in der Eurozone',
      summary: [
        'Der Bund plant 210 Milliarden Euro neue Schulden. Das ist fast jeder dritte Euro im Haushalt 2027, zeigt eine Analyse der ARD-Finanzredaktion.',
        'Frankreich und Italien stehen schlechter da. Ihre Schuldenquoten liegen 2027 bei rund 122 und 139 Prozent, Deutschlands bei rund 66 Prozent, erwartet die EU-Kommission.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Mehr Bundesanleihen am Markt senken die Bereitschaft der Anleger, auf Rendite zu verzichten – das verteuert über den Risikoaufschlag auch Kredite anderer Staaten.',
      relatedTopics: ['staatsanleihe', 'schulden-und-kredit'],
      relatedSymbols: ['dax'],
      sources: [
        {
          label:
            'tagesschau.de, Konjunktur vom 2.12.2026, 13:13 Uhr: „Wie Deutschlands Schulden andere Eurostaaten belasten"',
          url: 'https://www.tagesschau.de/wirtschaft/konjunktur/staatsschulden-deutschland-europa-zinsen-100.html',
        },
      ],
    },
    {
      headline:
        'Salesforce fällt trotz starker Zahlen, Snowflake springt trotz schwächerer',
      summary: [
        'Salesforce schlug die Erwartungen. Das Unternehmen verdiente 4,14 Dollar pro Aktie bei 11,63 Milliarden Dollar Umsatz. Die eigene Prognose für das laufende Quartal blieb aber unter der Markterwartung, und die Aktie fiel nachbörslich zehn Prozent.',
        'Snowflake verfehlte den Gewinn knapp. Beim Umsatz übertraf das Unternehmen die Erwartung und hob die Jahresprognose an. Die Aktie legte zehn Prozent zu.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein Kurs reagiert auf das, was als Nächstes kommt – nicht auf das, was schon feststeht. Deshalb zählt die Prognose oft mehr als das abgelaufene Quartal.',
      relatedTopics: ['aktie', 'wie-funktioniert-der-markt'],
      relatedSymbols: ['salesforce'],
      sources: [
        {
          label:
            'CNBC, 2.12.2026, 21:03 Uhr GMT: „Salesforce stock sinks 10% on weak earnings and revenue forecast"',
          url: 'https://www.cnbc.com/2026/12/02/salesforce-crm-q3-earnings-report-2027.html',
        },
        {
          label:
            'CNBC, 2.12.2026, 21:29 Uhr GMT: „Snowflake pops 10% on Q3 revenue beat, strong forecast"',
          url: 'https://www.cnbc.com/2026/12/02/snowflake-snow-q3-earnings-report-2027.html',
        },
      ],
    },
    {
      headline:
        'China greift mit einer Anordnung an die Investoren in den Aktienmarkt ein',
      summary: [
        'Chinas Börsen fallen seit fünf Monaten. Der Leitindex CSI 300 liegt rund 20 Prozent unter seinem Juni-Hoch, der Technologieindex STAR50 fast 40 Prozent darunter.',
        'Nun griff die Regierung ein. Premierminister Li Qiang forderte staatlich unterstützte Investoren am Freitag auf, den Markt stärker zu stützen. Die Zentralbank spritzte zusätzlich Geld ins Bankensystem.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein breiter Index und ein enger Technologieindex bilden dieselbe Volkswirtschaft unterschiedlich ab – deshalb kann der eine deutlich tiefer fallen als der andere.',
      relatedTopics: ['aktie', 'wie-funktioniert-der-markt'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'tagesschau.de, Finanzen vom 1.12.2026, 13:52 Uhr: „Sorge vor Flächenbrand: Peking greift in Aktienmärkte ein"',
          url: 'https://www.tagesschau.de/wirtschaft/finanzen/marktbericht-china-eingriffe-100.html',
        },
        {
          label:
            'handelsblatt.com, Marktberichte vom 2.12.2026, 9:41 Uhr: „Nikkei, Topix, CSI 300: Asiens Börsen schließen uneinheitlich – KI-Werte erholen sich"',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/marktberichte/nikkei-topix-csi-300-asiens-boersen-schliessen-uneinheitlich-ki-werte-erholen-sich/100274318.html',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'US-Arbeitsmarkt wächst zum Jahresende etwas stärker als erwartet',
      summary: [
        'US-Firmen schufen im November 76.000 neue Stellen. Das meldete der Zahlungsdienstleister ADP. Das waren mehr als die nach unten revidierten 67.000 im Oktober.',
        'Bildung und Gesundheit lieferten den größten Zuwachs mit 40.000 neuen Jobs. Der offizielle Bericht des US-Arbeitsministeriums folgt am Freitag.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Private Lohndaten erscheinen früher als der amtliche Bericht und gelten als Frühindikator – sie verschieben schon vor der offiziellen Zahl die Zinserwartung.',
      relatedTopics: ['notenbanken-geldpolitik'],
      relatedSymbols: ['sp500'],
      sources: [
        {
          label:
            'CNBC, 2.12.2026, 13:15 Uhr GMT: „Private companies added 76,000 jobs in November, close to expectations"',
          url: 'https://www.cnbc.com/2026/12/02/private-companies-added-76000-jobs-in-november-close-to-expectations.html',
        },
      ],
    },
    {
      headline: 'Nvidia-Justiziar widerspricht Konzernchef Huang vor dem US-Kongress',
      summary: [
        'Nvidia-Chef Jensen Huang äußerte sich neu. Bei seiner Anhörung am Dienstag räumte er erstmals ein, von der Umleitung firmeneigener KI-Chips nach China gewusst zu haben. Ein Abgeordneter warf ihm danach vorsätzliche Blindheit vor.',
        'Am Mittwoch widersprach ihm die eigene Firma. Nvidias Justiziar Tim Teter habe laut dem Ausschussvorsitzenden Brian Mast einigen Aussagen Huangs widersprochen. Am Donnerstag sagt Huang nun öffentlich vor dem Senatsausschuss für Bankwesen aus.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Der Kurs reagierte hier nicht auf eine Geschäftszahl, sondern auf eine Anhörung – ein Hinweis darauf, dass politische Risiken Bewertungen genauso bewegen können wie Bilanzen.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['nvidia'],
      sources: [
        {
          label:
            'handelsblatt.com, Marktberichte vom 2.12.2026, 22:30 Uhr: „Wall Street: US-Börsen schließen uneinheitlich – Tech-Aktien verlieren"',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/marktberichte/dow-sp-500-nasdaq-us-boersen-schliessen-uneinheitlich-tech-aktien-verlieren/100274452.html',
        },
        {
          label:
            'CNBC, 2.12.2026, 23:49 Uhr GMT: „Nvidia lawyer Tim Teter contradicted CEO Jensen Huang in testimony, Rep. Mast says"',
          url: 'https://www.cnbc.com/2026/12/02/nvidia-tim-teter-jensen-huang-china-congress.html',
        },
      ],
    },
  ],
}
