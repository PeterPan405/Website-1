import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-31.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-31 00:14 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-31',
  intro:
    'Die Fed-Protokolle sprechen für weitere Zinsschritte 2027, der Dax beendet sein bestes Börsenjahr, der Tankrabatt endet und Snap zahlt im Jugendschutz-Streit.',
  top: [
    {
      headline: 'Fed-Protokoll: Fast alle für weitere Zinsschritte 2027',
      summary: [
        'Die US-Notenbank hat ihr Dezember-Protokoll veröffentlicht. Fast alle Mitglieder halten weitere Zinserhöhungen 2027 für wahrscheinlich. Die Fed hatte den Leitzins zuletzt auf 4,00 bis 4,25 Prozent angehoben. Im eigenen Mittelwert stehen zwei weitere Schritte, acht Mitglieder rechnen sogar mit drei.',
        'Am Markt sind die Wetten gespalten. Beim Prognosemarkt Kalshi kommt eine Anhebung um 0,25 Punkte auf 26 Prozent, ein Schritt um 0,50 Punkte auf knapp ein Drittel. Die Rendite zweijähriger US-Anleihen gab leicht nach, auf 4,845 Prozent. Am Nachmittag folgen zudem die US-Erstanträge auf Arbeitslosenhilfe, veröffentlicht um 14:30 Uhr MEZ.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Zinsprognosen von Notenbanken und Wettmärkten wie Kalshi messen dasselbe Ereignis unterschiedlich: Die Fed blickt auf ihre eigene Geldpolitik, der Markt auf das Verhalten aller Teilnehmer. Weichen beide stark voneinander ab, zeigt das, wie unsicher selbst Fachleute den Zinsweg einschätzen.',
      relatedTopics: ['notenbanken-geldpolitik', 'staatsanleihe'],
      relatedSymbols: ['dow-jones', 'sp500', 'nasdaq-100'],
      sources: [
        {
          label:
            'Handelsblatt, 30.12.2026, 21:10 Uhr GMT: „Dow, S&P 500, Nasdaq: US-Börsen schließen im Minus – Fed stellt weitere Zinserhöhungen in Aussicht“',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/marktberichte/dow-sp-500-nasdaq-us-boersen-schliessen-im-minus/100281136.html',
        },
        {
          label:
            'CNBC, 30.12.2026, 19:47 Uhr GMT: „Prediction market traders are split on rate outlook for 2027“',
          url: 'https://www.cnbc.com/2026/12/30/prediction-market-traders-are-split-on-rate-outlook-for-2027.html',
        },
      ],
    },
    {
      headline: 'EZB: Firmenkredite im Euroraum wachsen so stark wie seit 2023 nicht',
      summary: [
        'Die EZB hat ihre Geldmengendaten für November veröffentlicht. Firmenkredite im Euroraum wuchsen um 4,8 Prozent zum Vorjahr, das größte Plus seit März 2023. Im Oktober lag die Rate noch bei 4,5 Prozent.',
        'Bei privaten Haushalten schwächte sich das Wachstum dagegen auf 3,0 Prozent ab. Die Geldmenge M3 legte nur noch um 2,9 Prozent zu, nach 3,6 Prozent im Vormonat. Das liegt unter der von Reuters befragten Analystenschätzung von 3,5 Prozent.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Mehr Firmenkredite deuten auf Investitionsbereitschaft hin, eine schwächere Geldmenge eher auf vorsichtigeres Sparen und Anlegen. Dass beide Kennzahlen im selben Monat gegenläufig liefen, zeigt, wie unterschiedlich sich einzelne Teile der Wirtschaft gerade entwickeln.',
      relatedTopics: ['notenbanken-geldpolitik', 'schulden-und-kredit'],
      relatedSymbols: ['euro-stoxx-50'],
      sources: [
        {
          label:
            'Handelsblatt, 30.12.2026, 11:43 Uhr: „EZB: Kreditvergabe an Firmen im Euro-Raum mit größtem Plus seit 2023“',
          url: 'https://www.handelsblatt.com/finanzen/geldpolitik/ezb-kreditvergabe-an-firmen-im-euro-raum-mit-groesstem-plus-seit-2023/100281072.html',
        },
        {
          label:
            'Deutsche Bundesbank, 30.12.2026: „Geldmengenentwicklung im Euroraum: November 2026“ (Originalveröffentlichung der EZB-Daten)',
          url: 'https://www.bundesbank.de/de/presse/pressemitteilungen/ezb/geldmengenentwicklung-im-euroraum-november-2026-989032',
        },
      ],
    },
    {
      headline: 'Tankrabatt endet: Sprit wird zum Jahreswechsel teurer',
      summary: [
        'Zum Jahreswechsel läuft der deutsche Tankrabatt aus. Das verteuert einen Liter Sprit nach Berechnungen von wallstreet-online um rund 17 Cent, der ADAC rechnet mit bis zu 20 Cent. Eine Tankfüllung von 50 Litern kann dadurch bis zu 10 Euro mehr kosten.',
        'Gleichzeitig fällt die 12-Uhr-Regel für Preiserhöhungen weg. Tankstellen dürfen ihre Preise ab dem neuen Jahr jederzeit anheben. Ein Preisdeckel des Kartellamts für Autobahntankstellen greift erst ab dem 6. Januar.',
      ],
      category: 'Steuern & Recht',
      whyItMatters:
        'Zwei Regeln, die bisher Preissprünge begrenzten, fallen fast gleichzeitig weg, während die neue Begrenzung erst eine Woche später startet. In dieser Lücke zeigt sich, wie stark Tankstellenpreise tatsächlich von Vorschriften statt vom Ölpreis abhängen.',
      relatedTopics: ['inflation'],
      relatedSymbols: ['brent'],
      sources: [
        {
          label: 'wallstreet-online, 30.12.2026: „Das ändert sich ab Neujahr beim Sprit“',
          url: 'https://www.wallstreet-online.de/nachricht/21901152-10-euro-tankfuellung-aendert-neujahr-sprit',
        },
        {
          label:
            'Tagesschau, 30.12.2026, 05:10 Uhr: „Tankstellen rechnen mit Preissprung nach Silvester“',
          url: 'https://www.tagesschau.de/wirtschaft/energie/spritpreise-jahreswechsel-100.html',
        },
      ],
    },
    {
      headline: 'Snap zahlt bis zu 500 Millionen Dollar im Jugendschutz-Streit',
      summary: [
        'Snap einigt sich mit Generalstaatsanwälten von 38 US-Bundesstaaten und Washington D.C. auf einen Vergleich. Der Konzern zahlt bis zu 500 Millionen Dollar, davon 350 Millionen Dollar in acht Jahresraten. Grund sind Vorwürfe, Snapchat mache junge Nutzer süchtig.',
        'Snap führt zudem neue Schutzfunktionen für Jugendliche ein, etwa eine automatische Nacktheits-Unkenntlichmachung und erweiterte Eltern-Kontrollen. Meta hatte sich im August mit denselben Bundesstaaten auf rund 16,7 Milliarden Dollar geeinigt. Der Vergleich mit Snap tritt zum 1. Februar in Kraft.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Vier Monate nach Metas deutlich größerem Vergleich zieht mit Snap der nächste große Anbieter nach. Solche Einigungen setzen oft einen neuen Mindeststandard, an dem sich auch andere Plattformen künftig messen lassen müssen.',
      relatedTopics: [],
      relatedSymbols: ['meta'],
      sources: [
        {
          label:
            'CNBC, 30.12.2026, 22:21 Uhr GMT: „Snap agrees to pay up to $500 million in settlement with state AGs over child social media use“',
          url: 'https://www.cnbc.com/2026/12/30/snap-to-pay-up-to-500-million-in-settlement-child-social-media-use.html',
        },
        {
          label:
            'Tagesschau, 30.12.2026, 19:35 Uhr: „Snap schließt Vergleich im Jugendschutz-Streit in den USA“',
          url: 'https://www.tagesschau.de/wirtschaft/unternehmen/snap-vergleich-100.html',
        },
      ],
    },
    {
      headline: 'Dax beendet 2026 mit Jahresplus von 8,5 Prozent',
      summary: [
        'Der Dax hat das Börsenjahr 2026 beendet. Am letzten verkürzten Handelstag stieg er um 0,3 Prozent auf 26.585 Punkte, der achte Gewinntag in Folge. Für das Gesamtjahr steht laut Reuters ein Plus von 8,5 Prozent zu Buche.',
        'Am Handel beteiligten sich zuletzt nur wenige Investoren. Das Volumen lag an den beiden Tagen zuvor jeweils unter 30 Millionen Dax-Aktien. Für 2027 erwarten Fachleute laut Tagesschau weitere, aber moderate Kursgewinne.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein Jahresergebnis, das in dünn gehandelten letzten Tagen entsteht, trägt oft wenige, aber sehr optimistische Anleger. Wie belastbar eine solche Rally ist, zeigt sich meist erst, wenn im neuen Jahr wieder mehr Marktteilnehmer mitbestimmen.',
      relatedTopics: ['boerse', 'aktie'],
      relatedSymbols: ['dax'],
      sources: [
        {
          label:
            'onvista/Reuters, 30.12.2026, 14:56 Uhr: „Dax beendet 2026 mit Jahresplus von 8,5 Prozent“',
          url: 'https://www.onvista.de/news/2026/12-30-dax-beendet-2026-mit-jahresplus-von-8-5-prozent-0-20-26598431',
        },
        {
          label:
            'Handelsblatt, 30.12.2026, 13:16 Uhr GMT: „Dax aktuell: Dax beendet Börsenjahr 2026 im Plus – Achter Gewinntag in Folge“',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/marktberichte/dax-aktuell-dax-beendet-boersenjahr-2026-im-plus-achter-gewinntag-in-folge/100281042.html',
        },
      ],
    },
  ],
  further: [],
}
