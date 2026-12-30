import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-30.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-30 00:15 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-30',
  intro:
    'Google meldet einen Datendiebstahl bei Gemini, die USA drohen Kanada mit höheren Autozöllen, Chinas Börsen fallen und ein US-Gericht bremst Aktien-Perpetuals.',
  top: [
    {
      headline: 'Google meldet Diebstahl von KI-Code – US-Börsen rutschen ab',
      summary: [
        'Ein Hacker erbeutete Code aus zwei KI-Modellen von Google. Alphabet bestätigte den Vorfall in einer Pflichtmitteilung an die US-Börsenaufsicht SEC. Betroffen sind Kopien der Modelle Gemini 4 Hydrogen und Gemini 4 Carbon. Der Zugriff erfolgte am 24. und 25. Dezember über gestohlene Zugangsdaten eines Mitarbeiters in einer Testumgebung. Google blockierte den Angreifer und sieht keine Hinweise auf Manipulation oder Datenabfluss bei Kunden.',
        'Die Alphabet-Aktie verlor am Dienstag 1,6 Prozent. Cybersicherheits-Aktien wie CrowdStrike und Palo Alto Networks legten dagegen zu. An der Gesamtbörse schlossen Dow Jones, S&P 500 und Nasdaq 100 schwächer. Ein neues US-Gesetz zu Chip-Exporten verstärkte zusätzlich die Sorgen der Anleger. Nvidia gab 1,2 Prozent ab, der Speicherchip-Hersteller Micron 4,5 Prozent.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Dass Cybersicherheitsfirmen von der Nachricht profitierten, während Google und Chiphersteller verloren, zeigt, wie unterschiedlich ein Sicherheitsvorfall einzelne Technologiebranchen trifft.',
      relatedTopics: ['boerse'],
      relatedSymbols: ['alphabet', 'nvidia', 'dow-jones', 'sp500', 'nasdaq-100'],
      sources: [
        {
          label:
            'CNBC, 29.12.2026, 21:08 Uhr GMT: „Google says attacker stole code of Gemini AI models in cyber breach“',
          url: 'https://www.cnbc.com/2026/12/29/google-says-attacker-stole-code-of-gemini-ai-models-in-cyber-breach.html',
        },
        {
          label:
            'onvista/dpa-AFX, 29.12.2026: „ROUNDUP/Aktien New York Schluss: KI- und Chip-Sorgen lasten auf Tech-Kursen“',
          url: 'https://www.onvista.de/news/2026/12-29-roundup-aktien-new-york-schluss-ki-und-chip-sorgen-lasten-auf-tech-kursen-0-10-26598121',
        },
      ],
    },
    {
      headline: 'Banken in den Niederlanden sperren Online-Zugänge',
      summary: [
        'Drei niederländische Banken haben am Dienstag ihre Online-Dienste eingeschränkt. NIBC und Ayvens Bank sperrten den Zugang zu ihren Sparkonten-Plattformen. Beide haben jeweils rund 300.000 Sparkunden in den Niederlanden. Die Förderbank BNG schloss ihre Plattformen ebenfalls, um Kundendaten und Geld zu schützen.',
        'Die Institute nennen zunehmende Hackeraktivität als Grund. Die niederländische Zentralbank hatte zuvor vor KI-gestützten Cyberangriffen gewarnt. Auch die EZB beschäftigt sich mit dem Risiko. EZB-Bankenaufseherin Anneli Tuominen riet Bürgerinnen und Bürgern im Euroraum, vorsorglich etwas Bargeld zu Hause zu haben.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Der Rat zu etwas Bargeld zu Hause kommt diesmal nicht von einem Verbraucherportal, sondern von der EZB-Bankenaufsicht selbst – ein Hinweis darauf, wie ernst die Notenbank das Cyberrisiko für Banken inzwischen nimmt.',
      relatedTopics: ['geldsystem', 'einlagensicherung'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'Handelsblatt, 29.12.2026, 13:29 Uhr: „Banken: Drei niederländische Banken sperren Online-Dienste nach Cyber-Bedrohungen“',
          url: 'https://www.handelsblatt.com/finanzen/banken-versicherungen/banken/banken-drei-niederlaendische-banken-sperren-dienste-nach-cyber-bedrohungen/100280867.html',
        },
      ],
    },
    {
      headline: 'Weißes Haus droht Kanada mit doppeltem Autozoll zum 1. Januar',
      summary: [
        'US-Präsident Trump droht erneut mit höheren Auto-Zöllen gegen Kanada. Im August kündigte er an, die Zölle auf kanadische Fahrzeuge und Autoteile zum 1. Januar auf 50 Prozent zu verdoppeln. Einen formellen Erlass gibt es bislang nicht. Aktuell gelten 25 Prozent auf Fahrzeuge und 25 Prozent auf Autoteile.',
        'Trump nennt fehlende Fortschritte bei den Handelsgesprächen als Grund. US-Botschafter Pete Hoekstra sagte, eine Verzögerung hänge vom weiteren Gesprächsverlauf ab. Toyota und Honda bauten zusammen rund 1,23 Millionen Fahrzeuge im vergangenen Jahr in Kanada. Das entspricht 76,5 Prozent der kanadischen Fahrzeugproduktion.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Die Drohung trifft vor allem japanische Hersteller mit Werken in Kanada besonders hart, weil Toyota und Honda einen Großteil der dortigen Produktion stellen – ein Beispiel dafür, wie US-Handelspolitik auch Lieferketten außerhalb der beteiligten Länder direkt trifft.',
      relatedTopics: ['aktien-laender-branchen'],
      relatedSymbols: ['toyota'],
      sources: [
        {
          label:
            'CNBC, 28.12.2026: „Trump could hike tariffs on Canadian vehicles and auto parts to 50% on Jan. 1“',
          url: 'https://www.cnbc.com/2026/12/28/trump-canada-auto-tariffs-jan-1.html',
        },
      ],
    },
    {
      headline: 'Chinas Börsen auf Talfahrt, Korea und Taiwan im Höhenflug',
      summary: [
        'Chinas Aktienmärkte steuern auf ihr schwächstes Jahr seit 2022 zu. Der MSCI-China-Index verlor laut Daten von LSEG 22,2 Prozent seit Jahresbeginn. Der Festland-Index CSI 300 gab 15,51 Prozent nach. Der Hang Seng Tech Index in Hongkong verlor sogar 36 Prozent.',
        'Südkoreas Kospi legte dagegen um mehr als 24 Prozent zu. Taiwans Taiex gewann fast 34 Prozent. Grund sind Speicherchip- und Halbleiterhersteller, die vom weltweiten KI-Infrastruktur-Boom profitieren. China kämpft dagegen mit einer seit sechs Jahren anhaltenden Immobilienkrise und schwacher Inlandsnachfrage.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Dass die Nachbarländer Südkorea und Taiwan vom KI-Boom profitieren, während China selbst zurückbleibt, zeigt, dass technologischer Ehrgeiz allein eine Börse nicht trägt.',
      relatedTopics: ['aktien-laender-branchen'],
      relatedSymbols: ['hang-seng', 'kospi', 'taiex'],
      sources: [
        {
          label:
            "CNBC, 30.12.2026: „China's stock market is headed for its worst year since 2022. Here's what to expect in 2027“",
          url: 'https://www.cnbc.com/2026/12/30/china-stock-slump-ai-2027.html',
        },
      ],
    },
    {
      headline: 'Gericht kippt CFTC-Freigabe für Aktien-Perpetuals',
      summary: [
        'Eine US-Bundesrichterin hat die CFTC-Zulassung für Aktien-Perpetuals gekippt. Lorna Schofield vom Bezirksgericht Manhattan gab der Behörde sieben Tage Zeit zur Umsetzung. Betroffen sind Produkte von Coinbase, Kalshi und Bitnomial. Die CFTC hatte die Kontrakte im November als Futures eingestuft und zugelassen.',
        'Perpetuals sind Terminkontrakte ohne festes Laufzeitende auf einzelne Aktien. Sie erlauben Privatanlegern eine deutlich höhere Hebelwirkung als der direkte Aktienhandel. Schon kleine Kursbewegungen könnten laut der Richterin Sicherheiten aufzehren und Zwangsverkäufe auslösen.',
      ],
      category: 'Geldanlage',
      whyItMatters:
        'Der Fall zeigt ein Grundprinzip von Derivaten mit hohem Hebel: Je größer die Hebelwirkung, desto schneller kann ein kleiner Kursausschlag das eingesetzte Kapital übersteigen.',
      relatedTopics: ['derivat', 'risiko-und-rendite'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'Handelsblatt, 29.12.2026: „Derivate: Dämpfer für Coinbase & Co: US-Gericht blockiert Produkte“',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/boerse-inside/derivate-us-gericht-blockiert-produkte-daempfer-fuer-coinbase-co/100280933.html',
        },
      ],
    },
  ],
  further: [],
}
