import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-25.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-25 00:19 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-25',
  intro:
    'Investoren aus den Emiraten verlassen Trumps Krypto-Bank, deutsche Finanzfirmen drosseln ihre Online-Dienste, die Bundesbank hebt den Basiszinssatz an.',
  top: [
    {
      headline: 'VAE-Investoren verlassen Trumps geplante Krypto-Bank komplett',
      summary: [
        'Investoren aus den Vereinigten Arabischen Emiraten haben ihren Anteil an der Holding hinter Trumps geplanter Krypto-Bank World Liberty Financial vollständig abgegeben. Das berichtet CNBC. Die Investoren, verbunden mit Scheich Tahnoon bin Zayed Al Nahyan, hielten zuvor 49 Prozent und zahlten dafür 500 Millionen Dollar. Der Anteil ging an eine Stiftung unter Leitung des Ex-Senators Tom Harkin über, der keine Verbindungen zu den Emiraten hat.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Der Rückzug fällt in die Wochen vor dem Jahreswechsel, in denen Demokraten im Kongress mehr Möglichkeiten erhalten, Unterlagen zu dem Geschäft anzufordern. Die US-Regierung bestreitet einen Zusammenhang zwischen der Investition und späteren Entscheidungen über Chip-Exporte an die Emirate.',
      relatedTopics: ['bitcoin-krypto'],
      relatedSymbols: [],
      sources: [
        {
          label:
            "CNBC, 24.12.2026, 23:09 Uhr GMT: „How a UAE sheikh's spy ties to Trump's crypto bank quietly unwound“",
          url: 'https://www.cnbc.com/2026/12/24/uae-spy-sheikh-trump-world-liberty-crypto-bank.html',
        },
      ],
    },
    {
      headline: 'Deutsche Finanzfirmen schränken vor Weihnachten ihre Online-Dienste ein',
      summary: [
        'Hanseatic Bank, Paycenter und Signal Iduna haben Teile ihrer digitalen Angebote eingeschränkt, aus Sorge vor Cyberangriffen über die Feiertage. Das berichtet das Handelsblatt. Signal Iduna hat sein Kundenportal bis zum 4. Januar vorsorglich abgeschaltet. Bei Kontist fehlt Kunden auch Wochen nach einem Hackerangriff weiterhin der volle Kontozugriff. Die EZB-Aufseherin Anneli Tuominen beziffert die gemeldeten Cybervorfälle bei beaufsichtigten Banken 2026 auf 90, doppelt so viele wie im Vorjahr.',
      ],
      category: 'Vorsorge',
      whyItMatters:
        'Ein abgeschaltetes Online-Banking bedeutet zunächst nur eingeschränkten Zugriff, nicht den Verlust der Einlagen – die Einlagensicherung greift unabhängig von der Erreichbarkeit einer App oder eines Portals.',
      relatedTopics: ['einlagensicherung'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'Handelsblatt, 23.12.2026, 19:13 Uhr GMT: „Cyberbedrohung: Mehrere Finanzfirmen schränken vor Weihnachten ihre Online-Dienste ein“',
          url: 'https://www.handelsblatt.com/finanzen/banken-versicherungen/cyberbedrohung-mehrere-finanzfirmen-schraenken-vor-weihnachten-ihre-online-dienste-ein/100280031.html',
        },
      ],
    },
    {
      headline: 'Bundesbank hebt Basiszinssatz zum Jahreswechsel auf 2,02 Prozent an',
      summary: [
        'Die Deutsche Bundesbank hat den Basiszinssatz zum 1. Januar 2027 von 1,52 auf 2,02 Prozent angehoben. Das teilte die Bundesbank mit. Der Satz bildet vor allem die Grundlage für gesetzliche Verzugszinsen. Grundlage der Anhebung ist der Hauptrefinanzierungssatz der EZB, der bei der Entscheidung vom 22. Dezember 2026 auf 2,90 Prozent stieg, nach 2,40 Prozent im Juni 2026.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Ein höherer Basiszinssatz verteuert ab Jahresbeginn Verzugszinsen bei verspäteten Zahlungen. Für Sparerinnen und Sparer hat der Satz selbst keine unmittelbare Bedeutung, spiegelt aber dieselbe Zinsentwicklung wider wie Tagesgeld- und Kreditkonditionen.',
      relatedTopics: ['notenbanken-geldpolitik'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'Deutsche Bundesbank, Pressemitteilung: „Bekanntgabe des Basiszinssatzes zum 1. Januar 2027: Anpassung auf 2,02 %“',
          url: 'https://www.bundesbank.de/de/presse/pressemitteilungen/bekanntgabe-des-basiszinssatzes-zum-1-januar-2027-anpassung-auf-2-02--1019710',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'Russlands Öl- und Gaseinnahmen sinken trotz hoher Energiepreise',
      summary: [
        'Russlands Einnahmen aus Öl- und Gasgeschäften dürften dieses Jahr um rund sechs Prozent sinken, den niedrigsten Stand seit 2020. Das berichtet das Handelsblatt unter Berufung auf Reuters. Als Gründe gelten hohe Steuerrabatte für Kraftstoffproduzenten und eine geringere Förderung infolge ukrainischer Angriffe auf Raffinerien. Erwartet werden rund 7,94 Billionen Rubel, umgerechnet etwa 90,3 Milliarden Euro, elf Prozent unter dem ursprünglichen Haushaltsziel.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Für den russischen Staatshaushalt bedeutet der Rückgang einen engeren Spielraum, gerade weil nicht die Energiepreise selbst sinken, sondern Fördermenge und steuerliche Entlastungen die Einnahmen drücken.',
      relatedTopics: ['rohstoffe'],
      relatedSymbols: ['brent'],
      sources: [
        {
          label:
            'Handelsblatt, 23.12.2026, 16:37 Uhr GMT: „Rohstoff: Russlands Öl- und Gaseinnahmen dürften spürbar fallen“',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/devisen-rohstoffe/rohstoff-russlands-oel-und-gaseinnahmen-duerften-spuerbar-fallen/100279969.html',
        },
      ],
    },
    {
      headline: 'Wirtschaftsvertrauen von US-Republikanern bricht auf Zweijahrestief ein',
      summary: [
        'Das Vertrauen republikanischer Wähler in die US-Wirtschaft ist im Dezember auf den niedrigsten Stand seit mindestens zwei Jahren gefallen, berichtet CNBC unter Berufung auf das Conference Board. Der Wert sank gegenüber November um rund sechs Prozent. Fergus McCormick vom Conference Board nennt Jobsorgen, die Börsenentwicklung und den Zinspfad als Gründe. In einer separaten CNBC-Umfrage bewerteten nur noch 39 Prozent der Republikaner die Wirtschaft als gut oder ausgezeichnet, nach über 50 Prozent im ersten Halbjahr.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Christopher Rupkey von Fwdbonds erwartet, dass die gedämpfte Stimmung bis weit ins neue Jahr anhält. Republikaner erwarten laut CNBC dennoch für das kommende Jahr eine Verbesserung der Wirtschaftslage.',
      relatedTopics: ['anlegerpsychologie'],
      relatedSymbols: ['sp500'],
      sources: [
        {
          label:
            "CNBC, 23.12.2026: „Republicans' confidence in the economy is crumbling under Trump“",
          url: 'https://www.cnbc.com/2026/12/23/republicans-economy-confidence-trump.html',
        },
      ],
    },
  ],
}
