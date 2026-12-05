import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-05.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-05 00:20 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-05',
  intro:
    'US-Jobdaten überraschen mit einem Rückgang, TSMC steckt 100 Milliarden Dollar mehr in US-Chipfabriken, und Bayer rechnet mit einer Zollbefreiung.',
  top: [
    {
      headline: 'US-Wirtschaft baut im November überraschend Stellen ab',
      summary: [
        'Die US-Wirtschaft baute im November 6.000 Stellen ab. Ökonomen hatten im Schnitt ein Plus von 86.000 erwartet. Die Arbeitslosenquote sank trotzdem auf 4,0 Prozent, weil die Erwerbsbevölkerung um 178.000 Menschen schrumpfte.',
        'Die US-Notenbank tagt am Mittwoch. Trotz der schwachen Zahlen erwarten Anleger weiter überwiegend eine Zinserhöhung um einen Viertelprozentpunkt. Die Inflation liegt seit rund fünfeinhalb Jahren über dem Zwei-Prozent-Ziel der Notenbank.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Ein schwacher Arbeitsmarkt spricht normalerweise für niedrigere Zinsen. Weil die Inflation seit Jahren über dem Ziel liegt, erwarten Anleger trotzdem eine Erhöhung.',
      relatedTopics: ['notenbanken-geldpolitik'],
      relatedSymbols: ['sp500', 'dax'],
      sources: [
        {
          label:
            "CNBC, 4.12.2026, 16:52 Uhr MEZ (15:52 Uhr GMT): „Jobs market hits the brakes with 'shocking' 6,000 drop in November, clouding the picture for the Fed\"",
          url: 'https://www.cnbc.com/2026/12/04/jobs-report-november-2026-.html',
        },
        {
          label:
            'CNBC, 4.12.2026, 22:11 Uhr MEZ (21:11 Uhr GMT): „10-year Treasury yield slides after unexpected November decline in jobs"',
          url: 'https://www.cnbc.com/2026/12/04/treasury-yields-bonds-fed.html',
        },
      ],
    },
    {
      headline: 'TSMC erhöht seine US-Investition auf 265 Milliarden Dollar',
      summary: [
        'TSMC feierte in Phoenix den Spatenstich für eine fünfte Chipfabrik. Der Auftragsfertiger erhöhte seine gesamte US-Investition auf 265 Milliarden Dollar, 100 Milliarden mehr als zuvor. Geplant sind am Standort bis zu zwölf Anlagen.',
        'US-Handelsminister Lutnick sagte, derzeit würden weniger als zwei Prozent der weltweit genutzten Spitzenchips in den USA gefertigt. TSMC-Chef Wei kündigte rund 18.000 direkte und 20.000 indirekte Arbeitsplätze in der Region an.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Zwischen dem ersten Spatenstich 2021 und dem Produktionsstart 2024 vergingen drei Jahre – eine Investitionszusage ist deshalb noch keine Lieferung.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['tsmc'],
      sources: [
        {
          label:
            'CNBC, 4.12.2026, 23:03 Uhr MEZ (22:03 Uhr GMT): „TSMC adds $100 billion to Arizona chipmaking buildout ahead of Trump speech"',
          url: 'https://www.cnbc.com/2026/12/04/tsmc-arizona-groundbreaking-trump-su.html',
        },
        {
          label:
            'nist.gov, Pressemitteilung vom 16.7.2026: „Trump Administration Secures Additional $100 Billion US Semiconductor Manufacturing Investment"',
          url: 'https://www.nist.gov/news-events/news/2026/07/trump-administration-secures-additional-100-billion-us-semiconductor',
        },
      ],
    },
    {
      headline: 'Bayer-Lobbyist rechnet mit Zollbefreiung für das US-Geschäft',
      summary: [
        'Bayers Chef-Lobbyist Matthias Berninger sagte der „Welt am Sonntag", der Konzern habe gute Gespräche mit der US-Regierung geführt. Er sei zuversichtlich, dass Bayer-Exporte in die USA künftig keine Zölle mehr zahlen müssen.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Zolldrohungen sind ein Druckmittel der US-Regierung gegenüber ausländischen Arzneimittelherstellern, um niedrigere Medikamentenpreise in den USA zu erreichen.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['bayer'],
      sources: [
        {
          label:
            'onvista.de, Meldung vom 5.12.2026, 00:05 Uhr, dpa-AFX: „Bayer rechnet mit einer Befreiung von US-Zöllen"',
          url: 'https://www.onvista.de/news/2026/12-05-bayer-rechnet-mit-einer-befreiung-von-us-zoellen-0-10-26587180',
        },
        {
          label:
            'wallstreet-online.de, Meldung vom 5.12.2026, 01:05 Uhr, dpa-AFX: „Bayer rechnet mit einer Befreiung von US-Zöllen"',
          url: 'https://www.wallstreet-online.de/nachricht/21794933-bayer-rechnet-befreiung-us-zoellen',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'Nasdaq und NYSE Arca starten fast durchgehenden Aktienhandel',
      summary: [
        'Ab Sonntag, dem 6. Dezember, bieten die Nasdaq und der Handelsplatz NYSE Arca eine neue Nachtsitzung für US-Aktien an. Sie läuft von 21 bis 4 Uhr Ostküstenzeit, also 3 bis 10 Uhr deutscher Zeit. Der reguläre Handel bleibt unverändert.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Vor- und nachbörslicher Handel stand bisher vor allem institutionellen Anlegern mit direktem Marktzugang offen – die neue Sitzung soll auch Privatanlegern besseren Zugang verschaffen.',
      relatedTopics: ['wie-funktioniert-der-markt'],
      relatedSymbols: ['nasdaq-100'],
      sources: [
        {
          label:
            'faz.net, Finanzmarkt vom 4.12.2026, 10:16 Uhr: „Handel ohne Atempause: In New York gibt es künftig Aktienhandel auch nachts"',
          url: 'https://www.faz.net/aktuell/finanzen/finanzmarkt/nyse-und-nasdaq-starten-nachthandel-was-das-fuer-anleger-bedeutet-accg-201741783.html',
        },
        {
          label:
            'euronews.com, Meldung vom 18.8.2026: „Nasdaq confirms 23-hour trading from December with new overnight session"',
          url: 'https://www.euronews.com/2026/08/18/nasdaq-confirms-23-hour-trading-from-december-with-new-overnight-session',
        },
      ],
    },
    {
      headline: 'Commerzbank-Aufsichtsratschef Weidmann weist Rücktrittsforderung zurück',
      summary: [
        'Großaktionär Unicredit verlangte öffentlich den vorzeitigen Rücktritt der Aktionärsvertreter im Commerzbank-Aufsichtsrat. Aufsichtsratschef Jens Weidmann lehnte das ab: Ein Gericht würde dann Nachfolger bestellen, nicht die Hauptversammlung.',
        'Ein ranghoher, von der FAZ nicht namentlich genannter Bundesbank-Vertreter kritisierte Unicredit-Chef Andrea Orcel: Er verhalte sich „wie ein Elefant im Porzellanladen".',
      ],
      category: 'Märkte',
      whyItMatters:
        'Bestellt ein Gericht statt der Hauptversammlung neue Aufsichtsratsmitglieder, ruht in dieser Zeit das Mitbestimmungsrecht der übrigen Aktionäre.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['dax'],
      sources: [
        {
          label:
            'handelsblatt.com, Banken vom 4.12.2026, 13:26 Uhr: „Unicredit: Commerzbank-Chefaufseher Weidmann lehnt vorzeitigen Rückzug des Aufsichtsrats ab"',
          url: 'https://www.handelsblatt.com/finanzen/banken-versicherungen/banken/commerzbank-chefaufseher-weidmann-lehnt-rueckzug-des-aufsichtsrats-ab/100275027.html',
        },
        {
          label:
            'faz.net, Finanzmarkt vom 4.12.2026, 7:34 Uhr: „Konflikt um Vorstände: Bundesbank kritisiert UniCredit nach Commerzbank-Eskalation"',
          url: 'https://www.faz.net/aktuell/finanzen/finanzmarkt/bundesbank-in-sorge-um-commerzbank-wegen-unicredit-accg-201742722.html',
        },
      ],
    },
  ],
}
