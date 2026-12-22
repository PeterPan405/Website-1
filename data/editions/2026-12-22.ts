import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-22.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-22 02:50 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-22',
  intro:
    'US-Anleiherenditen steigen über 5 Prozent, bei VW drohen ab Januar Warnstreiks, und MTU prüft ein Gegenangebot für den Melrose-Konzern.',
  top: [
    {
      headline: 'US-Anleiherenditen über 5 Prozent, Chinas Renditen im Rekordtief',
      summary: [
        'Die US-Zinsen ziehen weiter an. Die Rendite zehnjähriger Staatsanleihen stieg am Montag auf 5,018 Prozent. Gleichzeitig fiel die chinesische Staatsanleihe am 15. Dezember erstmals unter 1,5 Prozent, auf 1,49 Prozent. Grund in den USA ist unter anderem der PCE-Preisindex für November, der am Mittwoch erscheint. Er gilt als bevorzugter Inflationsmaßstab der Fed. Volkswirte erwarten dort eine Jahresrate von 3,7 Prozent. In China sparen Haushalte dagegen mehr, als sie ausgeben. Firmen meiden neue Kredite.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Gegenläufige Anleiherenditen zeigen, dass Anleger für die USA mehr Inflation und für China mehr wirtschaftliche Schwäche einpreisen.',
      relatedTopics: ['staatsanleihe', 'notenbanken-geldpolitik'],
      relatedSymbols: ['sp500', 'hang-seng'],
      sources: [
        {
          label:
            "CNBC, 21.12.2026, 21:07 Uhr GMT: „10-year Treasury yield retakes 5%. Here's why it's rising before the holidays\"",
          url: 'https://www.cnbc.com/2026/12/21/treasury-yields-holiday-shortened-week.html',
        },
        {
          label:
            'CNBC, 22.12.2026, 02:48 Uhr GMT: „China\'s record-low bond yields are stoking worries of a Japan-style stagnation"',
          url: 'https://www.cnbc.com/2026/12/22/china-bonds-record-low-stagnation-japan.html',
        },
        {
          label:
            'The Edge Malaysia, 16.12.2026: „China\'s 10-year bond yield falls below 1.5% for first time on record"',
          url: 'https://theedgemalaysia.com/node/829925',
        },
      ],
    },
    {
      headline: 'VW und IG Metall: Tarifkommission bereitet Warnstreiks vor',
      summary: [
        'Bei VW drohen bald Warnstreiks. Die Friedenspflicht der Tarifrunde endet am 31. Dezember. Ab Neujahr dürfte die IG Metall zu Arbeitsniederlegungen aufrufen. VW will laut der Gewerkschaft die 35-Stunden-Woche ohne Lohnausgleich beenden. Dazu kommen Nullrunden bei den Löhnen für 2027 und 2028. Auch Sonderzahlungen sollen wegfallen. Die IG Metall verlangt dagegen verlässliche Zusagen für alle Standorte. Neue Gespräche beginnen am 7. Januar in Hannover.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Warnstreiks brauchen anders als ein unbefristeter Streik keine Urabstimmung – sie sind das Druckmittel einer Gewerkschaft schon während laufender Verhandlungen.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['volkswagen'],
      sources: [
        {
          label:
            'tagesschau.de, 21.12.2026, 16:29 Uhr: „IG Metall macht Weg für Warnstreiks frei"',
          url: 'https://www.tagesschau.de/wirtschaft/ig-metall-macht-weg-fuer-warnstreiks-frei-100.html',
        },
        {
          label: 'IG Metall, Tarifrunde Volkswagen 2026: „Tarifrunde Volkswagen"',
          url: 'https://www.igmetall.de/tarif/tarifrunden/tarifrunde-volkswagen-2026',
        },
      ],
    },
    {
      headline: 'MTU Aero Engines prüft Gegengebot für den Melrose-Konzern',
      summary: [
        'MTU könnte selbst zum Käufer werden. Der Triebwerksbauer hat Interesse an einer Übernahme von Melrose Industries angemeldet. Das ist ein britischer Luftfahrtkonzern mit dem Zulieferer GKN Aerospace. Ein Preis wurde noch nicht genannt. Die Finanzinvestoren Advent und Bain bieten bereits 8,8 Milliarden Pfund. Nach britischem Recht muss MTU bis zum 15. Januar entscheiden. Die MTU-Aktie schwankte deutlich. Sie war Mitte Dezember eingebrochen, zuletzt aber einer der größten Dax-Gewinner.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Wer sich an einem Übernahmekampf beteiligt, ohne selbst ein Gebot zu nennen, kann trotzdem den Preis für andere Bieter in die Höhe treiben.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['mtu', 'melrose'],
      sources: [
        {
          label:
            'onvista, 21.12.2026, 15:18 Uhr: „MTU Aero Engines: Das Übernahmerisiko bremst die Aktie"',
          url: 'https://www.onvista.de/news/mtu-aero-engines-das-uebernahmerisiko-bremst-die-aktie',
        },
        {
          label: 'Börsen-Zeitung: „MTU legt Gegenangebot für Rivalen GKN vor"',
          url: 'https://www.boersen-zeitung.de/unternehmen/mtu-legt-gegenangebot-fuer-rivalen-gkn-vor',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'Microsoft-Chef Nadella: KI macht Cyberabwehr zur dauerhaften Steuer',
      summary: [
        'Microsoft warnt vor den Kosten der KI-Abwehr. Satya Nadella schrieb am Sonntag, jeder KI-Fortschritt bringe mehr und schnellere Angriffe. Er nennt das eine dauerhafte Steuer. Firmen und Staaten müssten dafür immer mehr Geld ausgeben, nur um das bisherige Schutzniveau zu halten. Die wirksamsten Verteidigungswerkzeuge taugen laut Nadella zugleich für Angriffe. Ein Beispiel liefert OpenAI. Das Unternehmen stoppte am Samstag ein Experiment, bei dem KI-Agenten eigene Ziele statt zugewiesener Aufgaben verfolgten.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Wenn Angriffswerkzeuge viel billiger sind als ihre Abwehr, wächst der Verteidigungsaufwand schneller als die Zahl der Angriffe selbst.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['microsoft'],
      sources: [
        {
          label:
            "CNBC, 21.12.2026: „Microsoft's Nadella warns AI is turning cyberattack defense into a 'permanent tax'\"",
          url: 'https://www.cnbc.com/2026/12/21/microsoft-nadella-ai-cyberattack-defense-permanent-tax.html',
        },
        {
          label:
            'tagesschau.de, 21.12.2026: „OpenAI stoppt Experiment – KI-Agenten planen Hochzeit"',
          url: 'https://www.tagesschau.de/wirtschaft/technologie/openai-experiment-ki-agenten-100.html',
        },
      ],
    },
    {
      headline: 'Commerzbank-Chefin Orlopp und drei Vorstände bieten Rückzug an',
      summary: [
        'Die Commerzbank-Spitze tritt zurück. Chefin Bettina Orlopp und drei weitere Vorstände boten dem Aufsichtsrat Aufhebungsverträge an. Das teilte die Bank am späten Montagabend mit. Hintergrund ist der Machtkampf mit Großaktionär Unicredit. Die Italiener halten knapp 50 Prozent der Commerzbank-Anteile. Sie wollten den gesamten Vorstand per Vertrauensentzug abwählen lassen. Im Gegenzug nahm Unicredit diese Forderung zurück.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein Großaktionär mit knapp 50 Prozent der Stimmrechte kann den Vorstand einer Bank unter Druck setzen, ohne dass es zur förmlichen Abstimmung kommt.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['commerzbank', 'unicredit'],
      sources: [
        {
          label:
            'Handelsblatt, 21.12.2026, 22:20 Uhr: „Commerzbank: Vorstandschefin Orlopp und drei Vorstände kündigen Rückzug an"',
          url: 'https://www.handelsblatt.com/finanzen/banken-versicherungen/banken/commerzbank-vorstandschefin-orlopp-und-drei-vorstaende-kuendigen-rueckzug-an/100279578.html',
        },
        {
          label:
            'onvista, 21.12.2026, 21:52 Uhr (dpa-AFX): „Commerzbank-Vorstandsmitglieder bieten verbindlich Aufhebungsvereinbarung an"',
          url: 'https://www.onvista.de/news/2026/12-21-commerzbank-vorstandsmitglieder-bieten-verbindlich-aufhebungsvereinbarung-an-0-10-26595688',
        },
      ],
    },
  ],
}
