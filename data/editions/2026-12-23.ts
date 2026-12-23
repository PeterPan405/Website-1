import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-23.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-23 00:57 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-23',
  intro:
    'Die Fed bekommt heute ihre bevorzugte Inflationszahl, für US-Kindersparkonten läuft die Einzahlfrist aus, SpaceX fängt doppelt, und S&P stuft Nvidia herab.',
  top: [
    {
      headline: 'Fed bekommt heute ihre bevorzugte Inflationszahl',
      summary: [
        'Die USA veröffentlichen heute den PCE-Preisindex für November. Er gilt als bevorzugter Inflationsmaßstab der Notenbank. Ökonomen erwarten eine Jahresrate von 3,7 Prozent. Die Rendite zehnjähriger US-Anleihen liegt bereits seit Tagen über 5 Prozent. Am Terminmarkt preisen Händler eine Zinserhöhung im Januar mit 85 Prozent Wahrscheinlichkeit ein.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Der PCE-Index ist für die Fed wichtiger als die bekanntere Verbraucherpreisrate CPI, weil er auch zeigt, wie Verbraucher ihr Kaufverhalten bei steigenden Preisen anpassen.',
      relatedTopics: ['notenbanken-geldpolitik', 'inflation'],
      relatedSymbols: ['sp500'],
      sources: [
        {
          label:
            'CNBC, 22.12.2026, 21:02 Uhr GMT: „10-year yield remains above 5% as investors look ahead to a key inflation gauge"',
          url: 'https://www.cnbc.com/2026/12/22/us-treasury-yields-investors-key-inflation-gauge.html',
        },
      ],
    },
    {
      headline: 'Frist für US-Sparkonten für Kinder läuft bald ab',
      summary: [
        'In den USA endet am 31. Dezember die Einzahlfrist für die neuen Trump-Konten. Jedes Kind bekommt vom Staat einmalig 1000 Dollar. Für 2026 dürfen Eltern bis zu 5000 Dollar einzahlen. Mehr als 70 Millionen Konten sind bereits eingerichtet. Spenden und Geschenke summierten sich bislang auf über 13 Milliarden Dollar.',
      ],
      category: 'Vorsorge',
      whyItMatters:
        'Wer ein Trump-Konto eröffnet, sichert sich die staatliche Starthilfe auch ohne eigene Einzahlung, und über 18 Jahre kann daraus durch Zinseszins ein spürbarer Betrag werden.',
      relatedTopics: ['zinseszins', 'portfolio-aufbau'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'CNBC, 22.12.2026, 11:11 Uhr EST: „Trump touts SpaceX stock gift. How Trump Accounts compare with 529s and custodial accounts"',
          url: 'https://www.cnbc.com/2026/12/22/trump-accounts-529-plans-custodial-accounts-year-end-gifts.html',
        },
      ],
    },
    {
      headline: 'SpaceX fängt erstmals Booster und Raumschiff im selben Flug auf',
      summary: [
        'SpaceX hat beim 16. Testflug von Starship erstmals beide Raketenstufen zurückgeholt. Der Booster landete nach sechs Minuten zurück am Turm. Das Raumschiff folgte einen Tag später nach 22 Stunden im All. Dabei wurden 24 neue Starlink-Satelliten ausgesetzt. Nach Angaben von SpaceX landete damit erstmals eine komplette Trägerrakete zurück auf der Startrampe.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Wiederverwendbare Raketenstufen senken die Kosten pro Start erheblich, weil die teuerste Hardware nicht nach jedem Flug neu gebaut werden muss.',
      relatedTopics: [],
      relatedSymbols: [],
      sources: [
        {
          label:
            'CNBC, 22.12.2026, 21:20 Uhr GMT: „SpaceX recovers Starship\'s booster and spacecraft for the first time in test flight"',
          url: 'https://www.cnbc.com/2026/12/22/spacex-wraps-starship-test-flight-with-recovery-of-booster-and-rocket.html',
        },
        {
          label:
            'wallstreet-online, 22.12.2026, dpa-AFX: „Erstmals beide Raketenstufen bei Starship-Test aufgefangen"',
          url: 'https://www.wallstreet-online.de/nachricht/21876684-erstmals-raketenstufen-starship-test-aufgefangen',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'Moderna ist 2026 der größte Gewinner im S&P 500',
      summary: [
        'Die Moderna-Aktie ist 2026 der große Gewinner im S&P 500. Sie legte um mehr als 730 Prozent zu. Ausgelöst wurde das durch zwei Studienerfolge bei Krebstherapien. Im Oktober brach der Kurs zwischendurch um bis zu 25 Prozent ein. Am Jahresende liegt die Aktie trotzdem weit über ihrem Stand von Jahresbeginn.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Der stärkste Einzeltitel des Jahres kommt nicht aus der KI-Branche, ein Hinweis, wie wenig verlässlich sich Jahresgewinner im Voraus vorhersagen lassen.',
      relatedTopics: ['aktie', 'risiko-und-rendite'],
      relatedSymbols: [],
      sources: [
        {
          label:
            "CNBC, 22.12.2026, 14:58 Uhr EST: „The S&P 500's biggest winner this year isn't an AI name. How to trade it from here\"",
          url: 'https://www.cnbc.com/2026/12/22/the-sp-500s-biggest-winner-this-year-isnt-an-ai-name-how-to-trade-it-from-here.html',
        },
      ],
    },
    {
      headline: 'S&P stuft Nvidia wegen Exportkontrollen und Führungsfragen herab',
      summary: [
        'Die Ratingagentur S&P Global senkt Nvidias Kreditwürdigkeit um eine Stufe. Aus AA wird AA-. Grund sind laufende Ermittlungen zu möglichen Exportkontrollverstößen. S&P nennt zudem Mängel in der Aufsicht durch das Management. Hintergrund ist ein neues US-Exportkontrollgesetz, das der Kongress verabschiedet hat. Ob Präsident Trump es unterschreibt, ließ er am Dienstag offen. Die Nvidia-Aktie fiel im nachbörslichen Handel um knapp 5 Prozent auf 125,60 Dollar.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Eine Ratingherabstufung verteuert künftige Anleihen des Unternehmens, auch wenn der Aktienkurs stärker auf Stimmung als auf die Kreditwürdigkeit reagiert.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['nvidia'],
      sources: [
        {
          label:
            'Handelsblatt, 22.12.2026, 11:54 Uhr GMT: „Dow, S&P 500, Nasdaq: US-Börsen schließen im Minus – S&P stuft Nvidia wegen Governance-Risiken herab"',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/marktberichte/dow-sp-500-nasdaq-us-boersen-schliessen-im-minus-sp-stuft-nvidia-wegen-governance-risiken-herab/100279719.html',
        },
        {
          label:
            'wallstreet-online, 22.12.2026: „Wegen US-Gesetz: Nvidia: Ratingagentur stuft den Chipriesen runter"',
          url: 'https://www.wallstreet-online.de/nachricht/21876225-us-gesetz-nvidia-ratingagentur-stuft-chipriesen-runter',
        },
      ],
    },
  ],
}
