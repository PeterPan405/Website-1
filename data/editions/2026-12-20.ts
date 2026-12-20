import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-20.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-20 00:12 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-20',
  intro:
    'Die Bundesbank sieht Aufschwung bei hoher Inflation, der Bundesrat billigt den Spritpreisdeckel, und Russlands Notenbank hält ihren Zins unverändert.',
  top: [
    {
      headline: 'Bundesbank erwartet Aufschwung, Inflation bleibt hoch',
      summary: [
        'Die Bundesbank rechnet für die kommenden Jahre mit einem anhaltenden Aufschwung in Deutschland. Für 2026 erwartet sie ein Wachstum von 1,0 Prozent, für 2027 von 1,1 Prozent, danach 1,0 und 0,9 Prozent bis 2029. Getragen werde das vor allem von höheren Staatsausgaben, steigenden Exporten und einer sich erholenden Nachfrage im Inland.',
        'Gleichzeitig bleibt die Inflation hoch: Für 2026 rechnet die Bundesbank mit 2,7 Prozent Teuerung, für 2027 sogar mit 3,2 Prozent, getrieben vor allem von gestiegenen Energiepreisen. Am Montag veröffentlicht die Bundesbank ihren nächsten Monatsbericht, am selben Tag entscheidet die chinesische Notenbank PBoC über ihren Leitzins.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Eine Wachstumszahl allein sagt wenig darüber, ob Menschen davon etwas spüren. Erst zusammen mit der Inflationsprognose zeigt sich, ob ein Aufschwung die Kaufkraft erhöht oder von steigenden Preisen aufgezehrt wird.',
      relatedTopics: ['notenbanken-geldpolitik', 'inflation'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'Bundesbank, Pressemitteilung, 18.12.2026, „Deutschland-Prognose der Bundesbank: Deutsche Wirtschaft im Aufschwung"',
          url: 'https://www.bundesbank.de/de/presse/pressemitteilungen/deutschland-prognose-der-bundesbank-deutsche-wirtschaft-im-aufschwung-1019294',
        },
      ],
    },
    {
      headline: 'Bundesrat gibt Weg für Spritpreisdeckel frei',
      summary: [
        'Der Bundesrat hat dem Spritpreisdeckel zugestimmt, er soll wie geplant am 6. Januar in Kraft treten. Die Bundesregierung sicherte den Ländern dafür eine Länderöffnungsklausel zu, die eigene Höchstpreise erlaubt – damit wurde ein Vermittlungsausschuss vermieden.',
        'Zum Jahreswechsel läuft außerdem der Tankrabatt von knapp 17 Cent je Liter aus, ebenso die 12-Uhr-Regel, die Tankstellen bislang nur eine Preiserhöhung am Mittag erlaubte. Mecklenburg-Vorpommerns Ministerpräsidentin Manuela Schwesig forderte zusätzlich eine Übergewinnsteuer auf die Krisenprofite der Mineralölkonzerne.',
      ],
      category: 'Steuern & Recht',
      whyItMatters:
        'Ein Preisdeckel und ein Steuerrabatt wirken unterschiedlich: Der eine kappt nur Ausreißer nach oben, der andere senkt die Grundlast an der Zapfsäule – wer das verwechselt, überschätzt die Wirkung des Deckels.',
      relatedTopics: ['budget-und-sparquote', 'rohstoffe'],
      relatedSymbols: ['brent', 'wti'],
      sources: [
        {
          label:
            'tagesschau.de, 18.12.2026, 11:23 Uhr, „Nach Zugeständnissen der Regierung: Bundesrat beschließt Spritpreisdeckel"',
          url: 'https://www.tagesschau.de/inland/innenpolitik/bundesrat-spritpreisdeckel-zustimmung-100.html',
        },
      ],
    },
    {
      headline: 'Russlands Zentralbank hält Zinssatz unverändert',
      summary: [
        'Russlands Notenbank hat ihren Leitzins am Freitag zum dritten Mal in Folge bei 14 Prozent belassen. Als Grund nannte sie Drohnenangriffe auf Raffinerien, die Produktionskapazitäten verringert und vor allem die Kraftstoffpreise erhöht hätten.',
        'Die Inflation liegt nach Angaben des russischen Wirtschaftsministeriums bei 7,7 Prozent und damit über der eigenen Zielspanne der Notenbank von 7,1 bis 7,6 Prozent. Notenbankchefin Elvira Nabiullina schloss eine Zinssenkung beim nächsten Treffen am 12. Februar aus und sprach von einem möglichen Schritt von mehr als 50 Basispunkten.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Ein unveränderter Leitzins kann trotzdem eine Verschärfung sein: Wer zum ersten Mal seit Monaten weitere Erhöhungen ankündigt, sendet ein anderes Signal als eine Notenbank, die einfach nur abwartet.',
      relatedTopics: ['notenbanken-geldpolitik', 'waehrungen-wechselkurse'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'handelsblatt.com, 18.12.2026, 16:37 Uhr, „Geldpolitik: Russische Zentralbank lässt Leitzins unverändert – Höhere Zinsen wegen Drohnenangriffen möglich"',
          url: 'https://www.handelsblatt.com/finanzen/geldpolitik/geldpolitik-russische-zentralbank-laesst-leitzins-unveraendert/100279013.html',
        },
        {
          label: 'cbr.ru, 18.12.2026, „Bank of Russia keeps the key rate at 14.00% p.a."',
          url: 'https://www.cbr.ru/eng/press/pr/?file=18122026_133000key_e.htm',
        },
      ],
    },
    {
      headline: 'Commerzbank setzt neues Kursziel für Gold und Silber',
      summary: [
        'Die Commerzbank hat ihr Kursziel für Gold bis Ende 2027 auf 4.100 Dollar je Feinunze angehoben, das sind knapp 12 Prozent mehr als am Freitagmorgen. Für Silber nennt sie ein Ziel von 50 Dollar, rund 17 Prozent höher als zu diesem Zeitpunkt.',
        'Rohstoffanalyst Carsten Fritsch rechnet damit, dass die US-Notenbank Fed ihren Zinserhöhungszyklus im ersten Quartal 2027 beendet. Analystin Barbara Lambrecht sieht im niedrigeren Silberpreis eine Chance, weil Hersteller von Solarmodulen dann weniger Anreiz hätten, ihren Silberverbrauch weiter zu senken.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Das Gold-Silber-Verhältnis zeigt, wie beide Preise zueinander stehen, nicht wohin sie sich einzeln bewegen – ein sinkendes Verhältnis bedeutet, dass Silber stärker zulegt als Gold, nicht automatisch, dass beide billiger werden.',
      relatedTopics: ['rohstoffe'],
      relatedSymbols: ['gold', 'silber'],
      sources: [
        {
          label:
            'goldreporter.de, 18.12.2026, „Commerzbank erwartet 4.100 Dollar für Gold und 50 für Silber"',
          url: 'https://www.goldreporter.de/commerzbank-erwartet-4-100-dollar-fuer-gold-und-50-fuer-silber/banken/263957/',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'Patrizia verlässt den SDax, Dortmund rückt nach',
      summary: [
        'Patrizia-Gründer Wolfgang Egger will über seine Holding First Capital Partner seinen Anteil mit einem Übernahmeangebot von 8,20 Euro je Aktie aufstocken, die Frist läuft bis zum 22. Januar. FCP hält bereits 68,3 Prozent und peilt bis zu 73 Prozent an.',
        'Patrizia wechselt vom regulierten Markt in das Börsensegment Scale und verlässt damit den SDax. An ihre Stelle rückt nach Angaben des Indexanbieters Stoxx zum 23. Dezember Borussia Dortmund nach.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein Index wie der SDax verlangt einen Mindestanteil frei handelbarer Aktien – zieht sich ein Großaktionär per Übernahmeangebot stärker in ein Unternehmen hinein, kann das den Ausschluss zur Folge haben, unabhängig vom Börsenwert.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['sdax'],
      sources: [
        {
          label:
            'onvista.de, dpa-AFX, 18.12.2026, 20:02 Uhr, „ROUNDUP 2: Patrizia verlässt SDax vor Weihnachten – Offerte von Großaktionär"',
          url: 'https://www.onvista.de/news/2026/12-18-roundup-2-patrizia-verlaesst-sdax-vor-weihnachten-offerte-von-grossaktionaer-0-10-26594678',
        },
        {
          label:
            'onvista.de, dpa-AFX, 18.12.2026, 19:14 Uhr, „INDEX-MONITOR: Borussia Dortmund ersetzt Patrizia im SDax"',
          url: 'https://www.onvista.de/news/2026/12-18-index-monitor-borussia-dortmund-ersetzt-patrizia-im-sdax-0-10-26594666',
        },
      ],
    },
  ],
}
