import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-27.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-27 00:54 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-27',
  intro:
    'Gold und Silber nach dem Rekordjahr, Buffetts Erbe bei Berkshire, Japans robuste Börse, Cyberversicherer unter Druck und ein Hackerangriff auf Coinbase.',
  top: [
    {
      headline: 'Gold und Silber nach dem Boom-Jahr: Was die Zinsen damit zu tun haben',
      summary: [
        'Silber ist 2026 nach einem Rekordhoch von rund 122 Dollar je Feinunze um mehr als 40 Prozent auf etwa 40 Dollar gefallen, meldet das Handelsblatt.',
        'Gold notierte laut Goldreporter am 23. Dezember bei 3.594,90 Dollar, 16,7 Prozent unter dem Jahresanfang, während die Rendite zehnjähriger US-Anleihen zuletzt bei 5,02 Prozent lag.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Steigende Anleiherenditen erhöhen die Opportunitätskosten zinsloser Anlagen wie Gold und Silber – ein Zusammenhang, der sich direkt an den aktuellen Kursen ablesen lässt.',
      relatedTopics: ['rohstoffe', 'notenbanken-geldpolitik'],
      relatedSymbols: ['gold', 'silber'],
      sources: [
        {
          label: 'Goldreporter, Marktbericht vom 23.12.2026, 8:15 Uhr',
          url: 'https://www.goldreporter.de/goldpreis-3600-dollar-anleiherenditen-steigen/marktbericht-gold/264062/',
        },
        {
          label:
            'Handelsblatt, 26.12.2026, 14:00 Uhr: „Schafft Silber das Comeback nach dem Crash?“',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/devisen-rohstoffe/silberpreis-schafft-silber-das-comeback-nach-dem-crash/100273680.html',
        },
      ],
    },
    {
      headline: 'Buffetts Erbe kontrolliert Berkshire – aber nicht zu gleichen Teilen',
      summary: [
        'Der Nachlass von Warren Buffett hält laut einer SEC-Meldung vom 14. Dezember 29,6 Prozent der Stimmrechte bei Berkshire Hathaway, aber nur 12,9 Prozent des wirtschaftlichen Anteils.',
        'Buffetts drei Kinder verwalten den Nachlass seit dem 14. Dezember gemeinsam und müssen laut CNBC bei Abstimmungen einstimmig handeln.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Die Lücke zwischen Stimmrecht und wirtschaftlichem Anteil zeigt, wie unterschiedlich gewichtete Aktienklassen Kontrolle unabhängig vom eingesetzten Kapital sichern können.',
      relatedTopics: ['aktie', 'boerse'],
      relatedSymbols: ['berkshire'],
      sources: [
        {
          label:
            "CNBC, 26.12.2026, 8:52 Uhr ET: „Buffett's children remain in control at Berkshire, for now“",
          url: 'https://www.cnbc.com/2026/12/26/buffetts-children-remain-in-control-at-berkshire-for-now.html',
        },
        {
          label: 'SEC EDGAR, Schedule 13D/A, Amendment No. 83, Ereignisdatum 14.12.2026',
          url: 'https://www.sec.gov/Archives/edgar/data/0001067983/000119312526505717/primary_doc.xml',
        },
      ],
    },
    {
      headline: 'Japans Börse zeigt sich robuster als die großen Westmärkte',
      summary: [
        'Der Nikkei 225 stand laut Handelsblatt zuletzt bei 61.428 Punkten, 22 Prozent über dem Jahresanfang, nach einem zwischenzeitlichen Rückgang von 15 Prozent seit dem Sommerhoch.',
        'Der Topix liegt bei 3.748 Punkten im Plus von 14,7 Prozent, während Dow Jones und Dax nach dem Sommer-Ausverkauf zeitweise auf ihre Jahresanfangsstände zurückfielen.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein positiver Jahresabschluss verdeckt, dass Anleger zwischenzeitlich zweistellige Verluste aushalten mussten – Jahresrendite und tatsächliches Anlegererlebnis fallen auseinander.',
      relatedTopics: ['aktien-laender-branchen', 'boerse'],
      relatedSymbols: ['nikkei-225'],
      sources: [
        {
          label:
            'Handelsblatt, 26.12.2026, 16:00 Uhr: „Warum Strategen auch 2027 auf Japan setzen“',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/anleger-tipp-warum-japans-boerse-2027-wieder-top-sein-koennte-auch-wegen-ki/100274829.html',
        },
        {
          label: 'aktiencheck.de, Nikkei-225-Analyse vom 24.12.2026',
          url: 'https://aktiencheck.de/artikel/nikkei-225-analyse-des-tages-2026-12-24',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'Warum Cyberversicherer wegen KI-Attacken an der Preisschraube drehen',
      summary: [
        'Munich Re will laut Handelsblatt sein Cybergeschäft 2026 leicht verkleinern, weil Schäden schneller wachsen als eingepreist, sagt Cyberchef Jürgen Reinhart.',
        'Laut FBI dauerten Cyberangriffe früher Wochen oder Monate, heute teils weniger als drei Stunden; CrowdStrike zählte im Oktober und November rund 600 KI-gestützte Angriffsversuche, berichtet CNBC.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Wenn Schäden schneller wachsen als die Prämienkalkulation, steigen entweder die Preise oder Versicherer ziehen sich aus einem Markt zurück – mit Folgen für die Policen vieler Unternehmen.',
      relatedTopics: ['risiko-und-rendite', 'aktie'],
      relatedSymbols: ['munich-re'],
      sources: [
        {
          label:
            'Handelsblatt, 26.12.2026, 10:01 Uhr: „Wie die aktuelle Angriffswelle den Markt für Cyberversicherungen verändert“',
          url: 'https://www.handelsblatt.com/finanzen/banken-versicherungen/versicherer/versicherung-zu-knapp-kalkuliert-cyberversicherer-muessen-preise-erhoehen/100278511.html',
        },
        {
          label: 'CNBC, 24.12.2026, 1:00 Uhr ET: „AI is accelerating cyberattacks“',
          url: 'https://www.cnbc.com/2026/12/24/ai-cyberattacks-hackers-defense-2027-outlook.html',
        },
      ],
    },
    {
      headline: 'Coinbase meldet gestohlenes Firmengeld – Kundenkonten bleiben unberührt',
      summary: [
        'Coinbase hat laut eigener Mitteilung bestätigt, dass Hacker am 25. Dezember über einen inzwischen behobenen Fehler in der Einzahlungsverarbeitung einen Teil des Firmengeldes entwendet haben, Kundengelder seien nicht betroffen.',
        'Blockchain-Analysten schätzen die Abhebungen auf 80 bis 86 Millionen Dollar, überwiegend in USDC, Ether und DAI; Coinbase selbst nennt bislang keine Summe und hat diese Schätzung nicht bestätigt.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Weil Börsen Kundengelder getrennt von eigenem Kapital verwahren, bedeutet ein Angriff auf das Firmenvermögen nicht automatisch, dass Nutzerguthaben in Gefahr sind.',
      relatedTopics: ['bitcoin-krypto', 'risiko-und-rendite'],
      relatedSymbols: ['bitcoin', 'ethereum'],
      sources: [
        {
          label:
            'Handelsblatt, 27.12.2026, 1:32 Uhr: „Hacker erbeuten Firmengelder bei Kryptobörse Coinbase“',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/devisen-rohstoffe/krypto-hacker-erbeuten-firmengelder-bei-kryptoboerse-coinbase/100280358.html',
        },
        {
          label: 'The Hacker News, 25.12.2026: „Hackers Exploit Coinbase Deposit Bug“',
          url: 'https://www.thehackernews.com/2026/12/hackers-exploit-coinbase-deposit.html',
        },
      ],
    },
  ],
}
