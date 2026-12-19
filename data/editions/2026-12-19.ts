import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-19.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-19 00:45 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-19',
  intro:
    'Der Bund übernimmt die Hälfte des Panzerbauers KNDS, die USA weiten Chip-Exportkontrollen aus, und Anthropic knackt zwei Billionen Dollar Börsenwert.',
  top: [
    {
      headline: 'Bund übernimmt die Hälfte von KNDS',
      summary: [
        'Der Bund steigt beim Panzerbauer KNDS ein.',
        'Die KfW hat am Freitag im Auftrag der Bundesregierung einen Vertrag unterzeichnet, der Deutschland die Hälfte der Anteile an der KNDS N.V. sichert. Der französische Staat hält weiterhin seine bisherigen 50 Prozent. Wirtschaftsministerin Katherina Reiche sprach von einer strategischen Absicherung der deutschen Verteidigungsfähigkeit. Verteidigungsminister Boris Pistorius nannte KNDS eine Schlüsseltechnologie und verwies auf die Systeme Leopard 2, Puma, Boxer und Panzerhaubitze 2000.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein Staat kann sich an einem Unternehmen auch beteiligen, ohne dass es an die Börse geht: Er kauft Anteile direkt von den bisherigen Eigentümern. Das spart den Umweg über eine öffentliche Notierung samt Bewertung durch den Markt.',
      relatedTopics: ['boerse', 'wie-funktioniert-der-markt'],
      relatedSymbols: ['rheinmetall'],
      sources: [
        {
          label:
            'Tagesschau, 18.12.2026, 18:22 Uhr: „Bund steigt mit 50 Prozent bei Panzerbauer KNDS ein“',
          url: 'https://www.tagesschau.de/wirtschaft/verteidigung-bund-einstieg-knds-100.html',
        },
      ],
    },
    {
      headline: 'USA stocken Chip-Exportkontrollen auf',
      summary: [
        'Die USA weiten ihre Exportkontrollen für Nvidia-Chips aus.',
        'Das Handelsministerium setzte am Freitag 47 weitere Firmen auf die Exportkontrollliste, darunter die indonesische Niederlassung von Megaspeed. Das Unternehmen steht im Verdacht, Nvidia-Chips nach China umgeleitet zu haben. Senator Chris Van Hollen hatte Handelsminister Howard Lutnick zuvor vorgeworfen, 2026 nur sieben Firmen auf die Liste gesetzt zu haben, gegenüber 494 im Jahr 2024. Nvidia verlangt von Cloud-Anbietern künftig, Verstöße gegen Exportregeln zu melden.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Auflagen wie Melde- und Prüfpflichten kosten Zeit und Geld und können Lieferungen verzögern. Solche regulatorischen Risiken fließen in die Bewertung eines Unternehmens ein, auch wenn sie sich nicht in einer einzelnen Kennzahl zeigen.',
      relatedTopics: ['risiko-und-rendite', 'wie-funktioniert-der-markt'],
      relatedSymbols: ['nvidia'],
      sources: [
        {
          label:
            'CNBC, 18.12.2026: „Commerce blacklists Megaspeed Indonesia, dozens more entities after Lutnick Senate hearing“',
          url: 'https://www.cnbc.com/2026/12/18/commerce-megaspeed-indonesia-lutnick-nvidia.html',
        },
        {
          label:
            'CNBC, 18.12.2026: „Nvidia is making AI cloud providers police their customers’ customers, documents show“',
          url: 'https://www.cnbc.com/2026/12/18/nvidia-ai-cloud-compliance.html',
        },
      ],
    },
    {
      headline: 'Anthropic knackt zwei Billionen Dollar Börsenwert',
      summary: [
        'Anthropic hat erstmals einen Börsenwert von über zwei Billionen Dollar erreicht.',
        'Die Aktie stieg am Freitag um zwölf Prozent, nach sechs Tagen in Folge mit Kursgewinnen. Anthropic war im November mit einem Marktwert von 1,8 Billionen Dollar an die Börse gegangen, der Start verlief zunächst holprig. Am Montag folgt die Aufnahme in den Nasdaq-100. Die Analysten von Piper Sandler bewerten die Aktie seit Mittwoch mit Overweight und einem Kursziel von 170 Dollar.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Wenn eine Aktie in einen Index wie den Nasdaq-100 aufgenommen wird, müssen Fonds, die diesen Index nachbilden, sie automatisch kaufen. Das kann die Nachfrage zusätzlich zum eigentlichen Geschäft erhöhen.',
      relatedTopics: ['aktie', 'boerse'],
      relatedSymbols: ['nasdaq-100'],
      sources: [
        {
          label:
            'CNBC, 18.12.2026, 16:24 Uhr Ortszeit: „Anthropic soars 12% to close above $2 trillion market cap for the first time“',
          url: 'https://www.cnbc.com/2026/12/18/anthropic-stock-ipo-market-cap.html',
        },
        {
          label:
            'wallstreet-online, 18.12.2026: „Aktie im Fokus: Anthropic 5. Tag mit Rekordhoch – 2 Billionen Dollar Börsenwert“',
          url: 'https://www.wallstreet-online.de/nachricht/21861978-aktie-fokus-anthropic-5-tag-rekordhoch-2-billionen-dollar-boersenwert',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'Netflix holt sich die Fußball-WM bis 2034',
      summary: [
        'Netflix hat sich die Übertragungsrechte für die Fußball-Weltmeisterschaften bis 2034 gesichert.',
        'Der Streamingdienst sicherte sich in den USA die Rechte an beiden Weltmeisterschaften der Männer 2030 und 2034 sowie beiden der Frauen 2027 und 2031. Offizielle Zahlen nannten Netflix und die FIFA nicht. Nach Berichten US-amerikanischer Medien, bislang unbestätigt, bot Netflix rund 3,75 bis 4 Milliarden Dollar, etwa 700 Millionen mehr als Amazon und der bisherige Rechteinhaber Fox. FIFA-Präsident Gianni Infantino sprach von einer besonderen Chance für den Fußball in den USA.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein mehrjähriger Rechtevertrag wird heute mit einer Summe bezahlt, die Erträge erst über viele Jahre hinweg einspielen sollen. Ob sich das lohnt, hängt davon ab, wie die künftigen Einnahmen gegenüber den heutigen Kosten gewichtet werden.',
      relatedTopics: ['aktie', 'wie-funktioniert-der-markt'],
      relatedSymbols: ['netflix'],
      sources: [
        {
          label:
            'Tagesschau, 18.12.2026, 09:13 Uhr: „Netflix sichert sich in den USA WM-Übertragungsrechte bis 2034“',
          url: 'https://www.tagesschau.de/wirtschaft/digitales/netflix-wm-uebertragung-usa-100.html',
        },
      ],
    },
    {
      headline: 'Bank of Japan erhöht Leitzins so stark wie seit 1995 nicht mehr',
      summary: [
        'Die Bank of Japan hebt ihren Leitzins an.',
        'Das ist der höchste Stand seit 1995. Die Notenbank erhöhte den Satz am Freitag um 0,25 Punkte auf 1,5 Prozent, die dritte Anhebung in diesem Jahr nach Juni und September. Zuletzt gab es 1989 drei Zinsschritte in einem Jahr. Der Ökonom Stefan Angrick von Moody’s Analytics rechnet für 2027 mit zwei weiteren Schritten auf dann 2 Prozent.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Steigen die Zinsen in einem Land stärker als anderswo, wird die dortige Währung für Anleger tendenziell attraktiver. Das kann sich auf den Wechselkurs auswirken und auf Geschäfte, die auf Zinsunterschieden zwischen Ländern beruhen.',
      relatedTopics: ['notenbanken-geldpolitik', 'waehrungen-wechselkurse'],
      relatedSymbols: ['nikkei-225', 'eur-jpy'],
      sources: [
        {
          label:
            'Handelsblatt, 18.12.2026, 09:12 Uhr: „Bank of Japan hebt Leitzins auf höchsten Stand seit 1995“',
          url: 'https://www.handelsblatt.com/finanzen/geldpolitik/geldpolitik-bank-of-japan-hebt-leitzins-auf-hoechsten-stand-seit-1995/100278810.html',
        },
      ],
    },
  ],
}
