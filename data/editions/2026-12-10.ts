import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-10.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-10 00:52 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-10',
  intro:
    'Die Fed erhöht die Zinsen, Broadcom und Adobe zeigen zwei Gesichter der KI-Rally, und vor Norwegens Küste liegt ein Rohstoffschatz.',
  top: [
    {
      headline: 'Fed erhöht Leitzins auf 4,00 bis 4,25 Prozent',
      summary: [
        'Die US-Notenbank hat ihren Leitzins erneut angehoben.',
        'Das Zielband liegt jetzt bei 4,00 bis 4,25 Prozent.',
        'Es ist die zweite Erhöhung in diesem Jahr.',
        'Die Entscheidung fiel einstimmig, mit allen zwölf stimmberechtigten Mitgliedern.',
        'Fed-Chef Kevin Warsh begründete den Schritt mit der weiterhin hohen Inflation.',
        'US-Präsident Trump hatte zuvor erneut niedrigere Zinsen gefordert.',
        'Für 2027 stellte die Fed mindestens zwei weitere Zinsschritte in Aussicht.',
        'Am Nachmittag veröffentlicht die US-Statistikbehörde die Verbraucherpreise für November.',
        'Ökonomen erwarten beim Gesamtindex einen leichten Rückgang.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Höhere Zinsen verteuern Kredite und lassen Anleger künftige Unternehmensgewinne stärker abzinsen, was besonders Wachstumswerte belastet.',
      relatedTopics: ['notenbanken-geldpolitik', 'inflation'],
      relatedSymbols: ['dax', 'sp500'],
      sources: [
        {
          label: 'tagesschau.de, 09.12.2026, 21:41 Uhr',
          url: 'https://www.tagesschau.de/wirtschaft/weltwirtschaft/fed-zinserhoehung-100.html',
        },
        {
          label: 'Handelsblatt, 09.12.2026, 19:41 Uhr',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/us-notenbank-fed-hebt-zinsen-um-025-prozentpunkte-an/100275829.html',
        },
      ],
    },
    {
      headline: 'Broadcom boomt mit KI-Chips, Adobes Ausblick enttäuscht',
      summary: [
        'Broadcom hat seinen Gewinn im vierten Quartal verdoppelt.',
        'Der Umsatz stieg um 97 Prozent auf 35,4 Milliarden Dollar.',
        'Die Umsätze mit KI-Chips wuchsen um 245 Prozent auf 22,3 Milliarden Dollar.',
        'Broadcom hob seine Umsatzprognose für KI-Chips auf 125 Milliarden Dollar an.',
        'Die Dividende steigt, zusätzlich kauft der Konzern Aktien für 20 Milliarden Dollar zurück.',
        'Adobe übertraf im selben Quartal ebenfalls die Erwartungen der Wall Street.',
        'Für das neue Jahr erwartet Adobe aber nur noch gut drei Prozent Wachstum.',
        'Die Adobe-Aktie brach danach zweistellig ein.',
        'Die Broadcom-Aktie legte dagegen nur moderat zu.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Der Kurs einer Aktie reagiert oft stärker auf die Prognose für die Zukunft als auf das bereits abgelaufene Quartal.',
      relatedTopics: ['aktie', 'boerse'],
      relatedSymbols: ['broadcom', 'adobe'],
      sources: [
        {
          label: 'wallstreet-online, Nachricht vom 09.12.2026',
          url: 'https://www.wallstreet-online.de/nachricht/21817271-starke-zahlen-wirkung-broadcom-liefert-ab-gewinn-verdoppelt-coup-gelingen',
        },
        {
          label: 'CNBC, 09.12.2026, 18:10 Uhr ET',
          url: 'https://www.cnbc.com/2026/12/09/broadcom-avgo-q4-2026-earnings-report.html',
        },
      ],
    },
    {
      headline: 'DIW senkt Wachstumsprognose für Deutschland',
      summary: [
        'Das DIW hat seine Wachstumsprognose für Deutschland gesenkt.',
        'Für 2027 erwartet das Institut nur noch 0,9 statt 1,0 Prozent Wachstum.',
        'Für 2028 rechnet das DIW mit lediglich 0,4 Prozent.',
        'Die Erholung werde fast allein vom Staat getragen, sagte Konjunkturchefin Geraldine Dany-Knedlik.',
        'Private Investitionen und Konsum kämen weiter nicht in Gang.',
        'Seit 2023 gingen in der Industrie rund 440.000 Arbeitsplätze verloren.',
        'Zugleich dürfte die Inflation 2027 auf 3,2 Prozent steigen.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Eine Erholung, die fast nur von Staatsausgaben getragen wird, steht auf einem anderen Fundament als eine von privaten Investitionen getragene.',
      relatedTopics: ['inflation'],
      relatedSymbols: ['dax'],
      sources: [
        {
          label: 'tagesschau.de, 09.12.2026, 13:36 Uhr',
          url: 'https://www.tagesschau.de/wirtschaft/konjunktur/diw-prognose-steigende-inflation-wachstum-100.html',
        },
      ],
    },
    {
      headline: 'Norwegen findet Rohstoffschatz vor seiner Küste',
      summary: [
        'Vor Norwegens Küste liegen offenbar gewaltige Metallvorkommen.',
        'Eine neue Untersuchung nennt 141,5 Millionen Tonnen Kupfer und 4.971 Tonnen Gold.',
        'Hinzu kommen große Mengen Zink, Kobalt und Silber.',
        'Der Wert dieser fünf Metalle liegt bei über 3,5 Billionen Dollar.',
        'Gefördert werden dürfte davon frühestens in den 2030er-Jahren.',
        'Die EU-Kommission gab zwei norwegischen Rohstoffprojekten bereits strategischen Status.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein geologisch nachgewiesenes Vorkommen ist noch keine wirtschaftlich abbaubare Reserve, der Weg zur tatsächlichen Förderung ist weit.',
      relatedTopics: ['rohstoffe'],
      relatedSymbols: ['kupfer', 'gold', 'silber'],
      sources: [
        {
          label: 'wallstreet-online, Nachricht vom 09.12.2026',
          url: 'https://www.wallstreet-online.de/nachricht/21815333-hoffnung-europas-industrie-kupfer-gold-seltene-erden-norwegen-gewaltige-schaetze',
        },
      ],
    },
    {
      headline: 'TUI erhöht Dividende trotz sinkendem Gewinn',
      summary: [
        'TUI hat im abgelaufenen Geschäftsjahr weniger umgesetzt.',
        'Der Umsatz sank um drei Prozent auf 23,5 Milliarden Euro.',
        'Der bereinigte Betriebsgewinn brach um fast zehn Prozent auf knapp 1,3 Milliarden Euro ein.',
        'TUI hatte zuvor zweimal vor sinkenden Gewinnen gewarnt.',
        'Die Dividende soll trotzdem von 10 auf 18 Cent je Aktie steigen.',
        'Die TUI-Aktie legte danach zeitweise rund 14 Prozent zu.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein bereits mehrfach angekündigter Gewinnrückgang überrascht Anleger am Tag der Veröffentlichung meist nicht mehr.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['mdax'],
      sources: [
        {
          label: 'tagesschau.de, 09.12.2026, 12:37 Uhr',
          url: 'https://www.tagesschau.de/wirtschaft/unternehmen/reisen-tourismus-tui-konsum-100.html',
        },
      ],
    },
  ],
  further: [],
}
