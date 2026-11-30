import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-11-30.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-11-30 00:15 UTC
 */
export const edition: DailyEdition = {
  date: '2026-11-30',
  intro:
    'Rechtsruck in Spanien, Sparkurs in Saudi-Arabien, schärfere US-Chipregeln gegen China, ein Berkshire-Milliardenurteil und Ärger um Trumps Krypto-Token.',
  top: [
    {
      headline: 'Saudi-Arabien tritt bei Mega-Bauprojekten auf die Bremse',
      summary: [
        'Saudi-Arabiens Wirtschaftsminister Faisal Alibrahim hat im Interview mit CNBC einen Kurswechsel beim Reformprogramm Vision 2030 beschrieben: Statt um jeden Preis zu wachsen, zähle jetzt der „richtige Preis" je eingesetztem Rial.',
        'Mehrere Vorzeigeprojekte wie die Gigastadt Neom, das Golfturnier LIV und ein geplanter Wolkenkratzer in Riad wurden gestreckt, verschoben oder gestoppt. Das reale Bruttoinlandsprodukt sank im dritten Quartal um 3,8 Prozent gegenüber dem Vorjahr.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Zeigt, wie ein ölabhängiges Land zwischen schnellem Wachstum und finanzierbarer Diversifizierung abwägen muss, sobald Öleinnahmen und Sicherheitslage gleichzeitig unter Druck stehen.',
      relatedTopics: ['budget-und-sparquote', 'rohstoffe'],
      relatedSymbols: ['saudi-aramco', 'brent'],
      sources: [
        {
          label:
            'CNBC, Meldung vom 28.11.2026: „Saudi Arabia shifts Vision 2030 spending amid economic and security pressure"',
          url: 'https://www.cnbc.com/2026/11/28/saudi-arabia-vision-2030-spending.html',
        },
      ],
    },
    {
      headline: 'USA verschärfen Chip-Regeln für chinesische Firmen',
      summary: [
        'Die US-Handelsaufsicht BIS hat eine Regel erlassen, die verhindert, dass chinesische Firmen Nvidia-Rechenleistung über Rechenzentren in Südostasien mieten – ein bisheriger Umweg um das direkte Lieferverbot nach China.',
        'Gleichzeitig gehen OpenAI und Anthropic laut CNBC gegen das Training chinesischer Modelle an den Antworten eigener Systeme vor. Der Branchendienst erwartet, dass sich der Abstand zu US-Spitzenmodellen 2027 zunächst vergrößert.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Zeigt, wie Exportkontrollen nicht nur den direkten Verkauf, sondern auch Umwege über Cloud-Anbieter im Ausland treffen müssen, um wirksam zu bleiben.',
      relatedTopics: ['aktien-laender-branchen'],
      relatedSymbols: ['nvidia', 'tsmc'],
      sources: [
        {
          label:
            'CNBC, Meldung vom 30.11.2026: „China-U.S. AI gap could widen as Washington cracks down on chip access"',
          url: 'https://www.cnbc.com/2026/11/30/us-chip-curbs-china-ai-models.html',
        },
      ],
    },
    {
      headline: 'Oregon öffnet Berkshire-Urteil zu Waldbränden wieder',
      summary: [
        'Der Oberste Gerichtshof von Oregon prüft nun sämtliche Einwände im Streit um ein Milliardenurteil gegen die Berkshire-Tochter PacifiCorp wegen vier Waldbränden am Labor-Day-Wochenende 2020, die elf Menschen töteten.',
        'Eine Jury hatte PacifiCorp 2023 für grob fahrlässig befunden und mehr als eine Milliarde Dollar Schadenersatz zugesprochen; ein Berufungsgericht kippte das Urteil im April wegen einer fehlerhaften Jury-Anweisung.',
      ],
      category: 'Geldanlage',
      whyItMatters:
        'Erinnert daran, dass ein Haftungsrisiko in einer einzelnen Tochtergesellschaft den Wert eines ganzen, breit gestreuten Konzerns wie Berkshire Hathaway belasten kann.',
      relatedTopics: ['risiko-und-rendite'],
      relatedSymbols: ['berkshire'],
      sources: [
        {
          label:
            'CNBC, Meldung vom 28.11.2026: „Billions on the line for Berkshire utility as Oregon’s high court reviews wildfire claims"',
          url: 'https://www.cnbc.com/2026/11/28/berkshire-utility-wildfire-claims.html',
        },
        {
          label:
            'OPB, Meldung vom 04.11.2026: „Wildfire survivors pack courtroom for PacifiCorp lawsuit"',
          url: 'https://www.opb.org/article/2026/11/04/wildfire-survivors-lawsuit-utility-company-fire-oregon/',
        },
      ],
    },
    {
      headline: 'Binance löst Kurssturz bei Trumps Krypto-Token aus',
      summary: [
        'Der Token WLFI des Kryptounternehmens World Liberty Financial, an dem eine Gesellschaft der Trump-Familie rund 38 Prozent hält, ist am Samstag binnen eines Tages von rund 0,037 auf etwa 0,016 Dollar gefallen.',
        'World Liberty Financial machte Binance verantwortlich: Die Börse habe WLFI-Terminkontrakte automatisch geschlossen. Binance erklärte laut CNBC, man prüfe die Marktaktivität und die Ausführungsdaten.',
      ],
      category: 'Geldanlage',
      whyItMatters:
        'Zeigt, wie empfindlich der Kurs eines wenig liquiden Tokens auf automatische Positionsschließungen an einer einzelnen Handelsplattform reagieren kann.',
      relatedTopics: ['bitcoin-krypto', 'risiko-und-rendite'],
      relatedSymbols: ['bitcoin'],
      sources: [
        {
          label:
            'CNBC, Meldung vom 28.11.2026: „Trump-backed World Liberty Financial blames Binance after crypto token falls more than 50%"',
          url: 'https://www.cnbc.com/2026/11/28/trump-world-liberty-wlfi-token-binance.html',
        },
      ],
    },
    {
      headline: 'Sánchez abgewählt: Rechtsbündnis gewinnt die Macht in Madrid',
      summary: [
        'Die konservative Partido Popular und die rechtspopulistische Vox haben bei der vorgezogenen Wahl in Spanien zusammen 186 der 350 Sitze gewonnen, teilte das Innenministerium nach Auszählung von rund 85 Prozent der Stimmen mit.',
        'Ministerpräsident Pedro Sánchez räumte seine Niederlage ein. Die Wahlbeteiligung lag bei fast 80 Prozent, dem höchsten Stand seit Spaniens Rückkehr zur Demokratie – und es wäre die erste Regierungsbeteiligung der extremen Rechten seit Franco.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein Rechtsbündnis an der Macht in einer der größten Volkswirtschaften der Eurozone kann Spaniens Haltung zu EU-Haushaltsfragen, Verteidigungsausgaben und den Beziehungen zu Washington verändern.',
      relatedTopics: ['aktien-laender-branchen'],
      relatedSymbols: ['santander', 'euro-stoxx-50'],
      sources: [
        {
          label:
            'onvista, dpa-AFX-Meldung vom 29.11.2026, 22:35 Uhr: „ROUNDUP 3: Rechtsbündnis gewinnt Wahl in Spanien - Sánchez abgewählt"',
          url: 'https://www.onvista.de/news/2026/11-29-roundup-3-rechtsbuendnis-gewinnt-wahl-in-spanien-snchez-abgewaehlt-0-10-26582473',
        },
        {
          label:
            'CNBC, Meldung vom 27.11.2026, 13:00 Uhr GMT: „Spain’s election could pull Madrid closer to Trump’s Washington"',
          url: 'https://www.cnbc.com/2026/11/27/spain-election-trump-sanchez.html',
        },
      ],
    },
  ],
  further: [],
}
