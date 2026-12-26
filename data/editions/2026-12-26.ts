import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-26.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-26 00:13 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-26',
  intro:
    'Kupfer fällt auf Jahrestief, Volksbanken kosten Milliarden, Dealmaker planen 2027, Tesla darf assistiert fahren, Asiens Börsen fallen wegen Exportsorgen.',
  top: [
    {
      headline:
        'Kupfer fällt auf Jahrestief, während eine Investitionslücke von 332 Milliarden Dollar droht',
      summary: [
        'Der Dreimonats-Kupferpreis an der Londoner Metallbörse fiel am 15. Dezember auf rund 11.500 Dollar je Tonne, den tiefsten Stand seit einem Jahr.',
        'Das sind gut 23 Prozent weniger als das Rekordhoch von 14.875 Dollar, das der Preis am 10. September erreicht hatte.',
        'Die Bank ING erwartet für die erste Jahreshälfte 2027 im Schnitt 12.900 Dollar je Tonne, für das vierte Quartal 13.400 Dollar.',
        'Nach Berechnungen von BloombergNEF fehlen bis 2050 weltweit 332 Milliarden Dollar an Investitionen in neue Minen.',
        'Ohne dieses Geld könnte die Angebotslücke bis 2050 auf 20 Millionen Tonnen pro Jahr wachsen, fast 44 Prozent der dann erwarteten Nachfrage.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein fallender Preis und eine wachsende langfristige Angebotslücke schließen sich nicht aus: Kupfer wird für die Elektrifizierung gebraucht, neue Minen brauchen aber oft über ein Jahrzehnt bis zur Förderung.',
      relatedTopics: ['rohstoffe'],
      relatedSymbols: ['kupfer'],
      sources: [
        {
          label: 'CNBC, Natalie Feary, 24.12.2026, 21:26 Uhr Eastern Time',
          url: 'https://www.cnbc.com/2026/12/25/copper-prices-supply-mining.html',
        },
        {
          label: 'BloombergNEF, Pressemitteilung, Transition Metals Outlook 2026',
          url: 'https://about.bnef.com/insights/commodities/bloombergnefs-transition-metals-outlook-2026-global-metal-supply-shortages-set-to-ease-but-copper-faces-a-332-billion-investment-gap/',
        },
      ],
    },
    {
      headline:
        'Zehn Genossenschaftsbanken mussten binnen drei Jahren mit 2,5 Milliarden Euro gestützt werden',
      summary: [
        'Der Bundesverband der Deutschen Volksbanken und Raiffeisenbanken musste zehn seiner Institute in drei Jahren mit insgesamt 2,5 Milliarden Euro stützen.',
        'Besonders betroffen ist die VR-Bank Bad Salzungen Schmalkalden in Thüringen, die seit Ende 2023 Unterstützung braucht.',
        'Sie erhielt seitdem Garantien und Zuschüsse von 560 Millionen Euro.',
        'Die Bank hatte Fußballvereine finanziert, in Ferienimmobilien auf Mallorca sowie in Wind- und Solarparks investiert und ein Bordell-Grundstück in Oberhausen gehalten.',
        'Sie ging damit höhere Risiken ein als die mehr als 600 anderen Genossenschaftsbanken und lag zudem lange im Streit mit der Aufsicht Bafin.',
      ],
      category: 'Vorsorge',
      whyItMatters:
        'Die Institutssicherung der Volks- und Raiffeisenbanken federt solche Ausfälle bislang für Kunden ab, zahlt diese Summen aber letztlich über die Beiträge aller angeschlossenen Banken.',
      relatedTopics: ['einlagensicherung'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'Handelsblatt, Elisabeth Atzler und Volker Votsmeier, 23.12.2026, 19:33 Uhr',
          url: 'https://www.handelsblatt.com/finanzen/banken-versicherungen/banken/volksbanken-die-krise-der-bodenstaendigen/100279286.html',
        },
        {
          label: 'Börsen-Zeitung, 01.10.2026',
          url: 'https://www.boersen-zeitung.de/banken-finanzen/die-teure-bilanz-der-genossenschaftlichen-nothilfe',
        },
      ],
    },
    {
      headline: 'Finanzinvestoren planen für 2027 mit einer neuen Welle an Übernahmen',
      summary: [
        'Investmentbanker rechnen weltweit mit rund 4,7 Billionen Dollar an Kapital, das 2027 in neue Übernahmen fließen könnte.',
        'Der finnische Aufzugbauer Kone will den deutschen Hersteller TK Elevator für einen Unternehmenswert von rund 29,4 Milliarden Euro übernehmen.',
        'Advent und Cinven hatten TK Elevator 2020 für 17,2 Milliarden Euro gekauft.',
        'Der Fahrdienst Uber will parallel den Essens-Lieferdienst Delivery Hero für rund 13 Milliarden Euro übernehmen.',
        'Als weitere Felder für Übernahmen gelten Rechenzentren, Lieferdienste und Abspaltungen aus großen Konzernen.',
      ],
      category: 'Geldanlage',
      whyItMatters:
        'Viele Private-Equity-Fonds stehen unter Druck, Beteiligungen aus den Jahren vor der Zinswende endlich zu verkaufen, was 2027 zu einer ungewöhnlich hohen Zahl an Übernahmen führen könnte.',
      relatedTopics: ['boerse'],
      relatedSymbols: ['uber'],
      sources: [
        {
          label: 'Handelsblatt, Hannah Krolle, 25.12.2026, 11:03 Uhr',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/ma-markt-das-jahr-der-uebernahmen-was-experten-fuer-deutschland-erwarten/100274044.html',
        },
        {
          label: 'Euronews, 29.04.2026',
          url: 'https://de.euronews.com/2026/04/29/aufzugriese-kone-kauft-deutschen-rivalen-tke-fur-294-milliarden-euro',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'Teslas Fahrassistent TAD erhält Zulassung für deutsche Straßen',
      summary: [
        'Deutschland erlaubt das Fahrassistenzsystem Tesla Assisted Driving seit dem 22. Dezember.',
        'Das Bundesverkehrsministerium erkennt damit eine niederländische Typgenehmigung an, die die EU-Staaten Mitte Dezember gemeinsam unterstützt hatten.',
        'TAD übernimmt Lenken, Bremsen und Beschleunigen und wechselt selbstständig die Spur.',
        'Nötig ist die Recheneinheit Hardware 4, ältere Fahrzeuge mit Hardware 3 bleiben zunächst außen vor.',
        'Tesla musste dafür den Namen ändern und die einstellbare Geschwindigkeitstoleranz von 50 auf höchstens 10 Prozent senken.',
      ],
      category: 'Märkte',
      whyItMatters:
        'TAD bleibt rechtlich ein Assistenzsystem der Stufe 2, kein autonomes Fahren – doch die EU-weite Anerkennung einer einzelnen Typgenehmigung könnte anderen Herstellern den Weg in weitere Länder erleichtern.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['tesla'],
      sources: [
        {
          label: 'Electrive, 23.12.2026',
          url: 'https://www.electrive.net/2026/12/23/tesla-assisted-driving-deutschland/',
        },
        {
          label: 'Tagesschau, Wirtschaft, Meldung vom 23.12.2026',
          url: 'https://www.tagesschau.de/wirtschaft/technologie/tesla-vorstufe-autonomes-fahren-assistenzsystem-100.html',
        },
      ],
    },
    {
      headline:
        'Börsen in Japan und China fallen wegen Sorge vor neuen US-Chipexportregeln',
      summary: [
        'Der Nikkei 225 fiel am Freitag um 0,6 Prozent auf 60.259 Punkte, der Topix gab 0,4 Prozent nach.',
        'In Shanghai verlor der Composite-Index 0,7 Prozent, der CSI 300 näherte sich mit minus 0,7 Prozent einem Achtzehn-Monats-Tief.',
        'Die Chipwerte Advantest und Tokyo Electron gaben zwei Prozent und mehr nach, nachdem US-Technologiewerte zuvor schwach geschlossen hatten.',
        'Anleger sorgen sich vor einem Gesetz zu schärferen US-Exportkontrollen für KI-Chips, über das Präsident Trump derzeit entscheidet.',
        'Aktien von Förderern Seltener Erden legten zu, weil Peking laut Berichten eigene Exportbeschränkungen für diesen Rohstoff erwägt.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein chinesisches Gegenstück zu den US-Chipexportkontrollen träfe Lieferketten weit über Technologiewerte hinaus, weil Seltene Erden in Motoren, Batterien und vielen Industrieprodukten stecken.',
      relatedTopics: ['boerse', 'aktien-laender-branchen'],
      relatedSymbols: ['nikkei-225'],
      sources: [
        {
          label: 'Handelsblatt, Marktbericht vom 25.12.2026, 10:46 Uhr',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/marktberichte/nikkei-und-topix-boersen-in-japan-und-china-im-minus-techwerte-belasten/100280225.html',
        },
        {
          label: 'Swissinfo/Bloomberg, Markets Wrap, 23.12.2026',
          url: 'https://www.swissinfo.ch/eng/asian-stocks-set-to-fall-as-us-chip-curbs-weigh:-markets-wrap/92586361',
        },
      ],
    },
  ],
}
