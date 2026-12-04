import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-04.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-04 00:17 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-04',
  intro:
    'Bitcoin stürzt nach Quantencomputer-Warnung ab, Unicredit stellt den Commerzbank-Vorstand zur Abstimmung, der US-Jobbericht kommt vor der Fed-Sitzung.',
  top: [
    {
      headline: 'Bitcoin fällt nach Quantencomputer-Warnung auf Zweijahrestief',
      summary: [
        'Bitcoin fiel am Donnerstag um rund zwölf Prozent auf etwa 52.124 Dollar, zwischenzeitlich sogar auf 50.910 Dollar – den tiefsten Stand seit August 2024. Auslöser war eine gemeinsame Erklärung der NSA, der Cybersicherheitsbehörde CISA und des Office of the National Cyber Director vom Mittwoch. Sie warnten vor Fortschritten künstlicher Intelligenz, die heutige Verschlüsselung gefährden könnten.',
        'Am Donnerstag schlossen sich Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI und Oracle der Warnung an. Allein binnen 24 Stunden wurden Kryptowerte von mehr als zwei Milliarden Dollar zwangsweise liquidiert. Gleichzeitig legten deutsche Bundesanleihen zu, und die Cybersicherheits-Aktien CrowdStrike und Palo Alto Networks gewannen rund 14 und 15 Prozent.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Dieselbe Nachricht bewegte Anlageklassen gegenläufig: Bitcoin fiel, während sichere Häfen wie Bundesanleihen und die vom Thema profitierenden Cybersicherheits-Aktien deutlich zulegten.',
      relatedTopics: ['bitcoin-krypto'],
      relatedSymbols: ['bitcoin'],
      sources: [
        {
          label:
            'CNBC, 3.12.2026, 22:49 Uhr MEZ (21:49 Uhr GMT): „Bitcoin drops 12% as quantum security worries grow"',
          url: 'https://www.cnbc.com/2026/12/03/bitcoin-btc-crypto-quantum-security-risks.html',
        },
        {
          label:
            "CNBC, 3.12.2026, 16:00 Uhr MEZ (15:00 Uhr GMT): „'Do not ignore this': Tech giants urge post-quantum encryption after NSA cybersecurity warning\"",
          url: 'https://www.cnbc.com/2026/12/03/tech-microsoft-anthropic-quantum-crypto-nsa-warning.html',
        },
      ],
    },
    {
      headline: 'US-Arbeitsmarktbericht erscheint fünf Tage vor der Fed-Sitzung',
      summary: [
        'Das US-Arbeitsministerium veröffentlicht heute um 14:30 Uhr deutscher Zeit den Arbeitsmarktbericht für November. Nach Dow-Jones-Konsens erwarten Ökonomen rund 86.000 neue Stellen, deutlich weniger als die 165.000 im Oktober. Die Arbeitslosenquote soll unverändert bei 4,1 Prozent bleiben.',
        'Die Daten kommen fünf Tage vor der Fed-Sitzung am 9. Dezember, bei der Investoren eine Zinserhöhung um einen Viertelprozentpunkt erwarten. Donald Trump sagte am Donnerstag, der designierte künftige Fed-Chef Kevin Warsh habe ihn angerufen; er selbst fordere niedrigere statt höhere Zinsen.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Ein Arbeitsmarktbericht kurz vor einer Zinssitzung wiegt für die Notenbank schwerer als sonst, weil er die letzte große Konjunkturzahl vor der Entscheidung ist.',
      relatedTopics: ['notenbanken-geldpolitik'],
      relatedSymbols: ['sp500'],
      sources: [
        {
          label:
            'CNBC, 3.12.2026, 22:28 Uhr MEZ (21:28 Uhr GMT): „The big November jobs report will be released Friday. Here\'s what to expect"',
          url: 'https://www.cnbc.com/2026/12/03/jobs-report-november-2026-expectation.html',
        },
        {
          label:
            'wallstreet-online.de, Meldung vom 3.12.2026, 21:00 Uhr: „Silberpreis: Warum der US-Arbeitsmarktbericht am Freitag brandgefährlich wird"',
          url: 'https://www.wallstreet-online.de/nachricht/21789032-silber-knallen-silberpreis-us-arbeitsmarktbericht-freitag-brandgefaehrlich',
        },
      ],
    },
    {
      headline:
        'Unicredit lässt über Vertrauensentzug für ganzen Commerzbank-Vorstand abstimmen',
      summary: [
        'Die italienische Großbank Unicredit beantragte eine außerordentliche Hauptversammlung der Commerzbank. Am 4. Februar soll virtuell über einen Vertrauensentzug für jedes der sieben Vorstandsmitglieder einzeln abgestimmt werden. Unicredit nennt das keinen neuen Schritt, sondern den von Anfang an angekündigten Verfahrensweg.',
        'Die Commerzbank bezeichnet den Antrag als unnötige Eskalation. Ein Vertrauensentzug der Hauptversammlung wäre für den Aufsichtsrat nicht bindend, gäbe ihm aber nach deutschem Aktienrecht einen Grund, Vorstandsmitglieder abzuberufen. Laut Handelsblatt laufen bereits Gespräche über mögliche Aufhebungsverträge.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein Vertrauensentzug der Aktionäre ist kein bindender Beschluss – er liefert aber dem Aufsichtsrat die rechtliche Handhabe, Vorstände auch gegen ihren Willen abzuberufen.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['dax'],
      sources: [
        {
          label:
            'handelsblatt.com, Banken vom 3.12.2026, 17:27 Uhr: „Übernahme: Unicredit will über Vertrauensentzug für alle Commerzbank-Vorstände abstimmen"',
          url: 'https://www.handelsblatt.com/finanzen/banken-versicherungen/banken/commerzbank-unicredit-laesst-ueber-alle-sieben-vorstaende-abstimmen/100274849.html',
        },
        {
          label:
            'tagesschau.de, Meldung vom 3.12.2026, 18:04 Uhr: „UniCredit will Misstrauensvotum gegen ganzen Commerzbank-Vorstand"',
          url: 'https://www.tagesschau.de/wirtschaft/unternehmen/commerzbank-unicredit-uebernahme-hauptversammlung-100.html',
        },
      ],
    },
  ],
  further: [
    {
      headline:
        'Republikaner und Demokraten legen Gesetzentwurf gegen chinesische Autos vor',
      summary: [
        'Eine überparteiliche Gruppe von Abgeordneten aus Republikanern und Demokraten stellte am Donnerstag einen Gesetzentwurf vor, den Connected Vehicle Security Act. Er soll Einfuhr, Herstellung und Verkauf von Fahrzeugen mit China-Bezug verbieten, ebenso chinesische Software und Datensysteme für vernetzte Autos. Das Repräsentantenhaus will nächste Woche abstimmen.',
        'Schon jetzt verhindern Richtlinien aus der Amtszeit Joe Bidens weitgehend den Verkauf chinesischer Fahrzeuge in den USA, und auf chinesische Elektroautos liegen Zölle von mehr als 100 Prozent. Nach onvista könnten vom endgültigen Text auch Hersteller wie Mercedes-Benz betroffen sein, an dem ein chinesischer Investor rund zehn Prozent hält.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein Zoll verteuert den Import und lässt ihn trotzdem zu; ein Verbot schließt den Markt unabhängig vom Preis vollständig – zwei verschiedene Werkzeuge der Handelspolitik.',
      relatedTopics: ['aktien-laender-branchen'],
      relatedSymbols: ['mercedes-benz'],
      sources: [
        {
          label:
            'wallstreet-online.de, Meldung vom 3.12.2026, 21:29 Uhr: „USA & China: Die Tür ist zu: Die USA verbieten alle China-Autos"',
          url: 'https://www.wallstreet-online.de/nachricht/21788141-usa-china-tuer-zu-usa-verbieten-china-autos',
        },
        {
          label:
            'onvista.de, Meldung vom 3.12.2026, 16:08 Uhr: „BYD: Ein Verbot könnte den Zugang zum US-Automarkt versperren"',
          url: 'https://www.onvista.de/news/2026/12-03-byd-ein-verbot-koennte-den-zugang-zum-us-automarkt-versperren-40338625-19-26585929',
        },
      ],
    },
    {
      headline: 'Zahl der Milliardäre steigt laut UBS-Studie auf Rekordhoch',
      summary: [
        'Die UBS zählt in einer neuen Studie weltweit 3.302 Milliardäre in 47 untersuchten Märkten – 13,1 Prozent mehr als im Vorjahr und erstmals über 3.000. Ihr Gesamtvermögen stieg um fast 25 Prozent auf knapp 19,7 Billionen Dollar. In Deutschland zählt die Studie 193 Milliardäre, nach 156 im Vorjahr.',
        'In den USA stieg die Zahl von 924 auf 1.009 Milliardäre. Seit 2017 hat sich ihr Gesamtvermögen mehr als verdoppelt, von 8,9 Billionen Dollar. Die UBS führt den Zuwachs vor allem auf Kursgewinne und außergewöhnliche Gewinne in Technologie und künstlicher Intelligenz zurück.',
      ],
      category: 'Geldanlage',
      whyItMatters:
        'Das Milliardärsvermögen wuchs seit 2017 um rund 120 Prozent und damit nur knapp stärker als der Weltaktienindex MSCI ACWI mit rund 115 Prozent im selben Zeitraum.',
      relatedTopics: ['risiko-und-rendite'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'wiwo.de, Meldung vom 3.12.2026, 10:14 Uhr: „Superreiche: Milliardärsvermögen steigen weltweit auf Rekordhoch"',
          url: 'https://www.wiwo.de/finanzen/superreiche-milliardaersvermoegen-steigen-weltweit-auf-rekordhoch/100274725.html',
        },
        {
          label:
            'tagesschau.de, Meldung vom 3.12.2026, 17:41 Uhr: „Zahl der Milliardäre laut Großbank UBS weltweit auf Rekordhoch"',
          url: 'https://www.tagesschau.de/wirtschaft/weltwirtschaft/zahl-milliardaere-rekordhoch-100.html',
        },
      ],
    },
  ],
}
