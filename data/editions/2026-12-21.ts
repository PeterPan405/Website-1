import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-21.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-21 00:19 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-21',
  intro:
    'Huthi-Drohnen treffen eine Gasanlage bei Dschidda, Berkshire baut den Delta-Anteil aus, und der US-Senat beschließt neue Chip-Exportkontrollen.',
  top: [
    {
      headline: 'Huthi-Drohne trifft Gasanlage in Dschidda',
      summary: [
        'Eine Drohne hat am Sonntag die Flüssiggasanlage Khazeen im saudischen Dschidda getroffen, teilte die von Saudi-Arabien geführte Militärkoalition mit. Als Urheber gelten die vom Iran unterstützten Huthi-Rebellen aus dem Jemen. Angaben zu Opfern oder Schäden liegen nicht vor. Die Huthi hatten zuvor gedroht, nach dem Abfangen mehrerer Schiffe nahe Ras Isa Dschidda und weitere saudische Häfen am Roten Meer ins Visier zu nehmen.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Angriffe auf Infrastruktur am Roten Meer erhöhen die Risikoprämie im Ölpreis, auch ohne unmittelbaren Angebotsausfall.',
      relatedTopics: ['rohstoffe'],
      relatedSymbols: ['brent', 'wti'],
      sources: [
        {
          label:
            'CNBC, 20.12.2026, 13:26 Uhr GMT: „Iran-backed Houthis strike Jeddah gas company, Saudi-led coalition says“',
          url: 'https://www.cnbc.com/2026/12/20/houthis-strike-saudi-gas-company.html',
        },
      ],
    },
    {
      headline: 'E-Auto-Förderung nützt überproportional chinesischer Produktion',
      summary: [
        '25,4 Prozent der mit der deutschen Kaufprämie geförderten Elektroautos stammen laut einer Studie von Transport & Environment aus chinesischer Produktion, bei Plug-in-Hybriden sind es 38 Prozent. Rund 37 Prozent aller geförderten Fahrzeuge wurden außerhalb der EU gebaut. Grundlage sind Bafa-Daten vom 1. November und Produktionsdaten von GlobalData. Der Bund hat für das Programm bislang rund 3 Milliarden Euro bereitgestellt.',
      ],
      category: 'Steuern & Recht',
      whyItMatters:
        'Eine Kaufprämie, die sich am Fahrzeug statt am Produktionsstandort orientiert, kann einen Teil ihrer Fördersumme an ausländische Werke lenken.',
      relatedTopics: ['aktien-laender-branchen'],
      relatedSymbols: ['volkswagen', 'bmw', 'mercedes-benz'],
      sources: [
        {
          label:
            'tagesschau.de, 18.12.2026, 15:09 Uhr: „Chinas Autohersteller profitieren besonders von E-Auto-Prämie“',
          url: 'https://www.tagesschau.de/wirtschaft/unternehmen/china-profitiert-stark-von-e-auto-praemie-100.html',
        },
        {
          label:
            'autohaus.de, 18.12.2026, 8:43 Uhr (dpa): „Elektroauto-Prämie: Rund jedes vierte Auto kommt aus China“',
          url: 'https://www.autohaus.de/nachrichten/politik/elektroauto-praemie-rund-jedes-vierte-auto-kommt-aus-china-3966995',
        },
      ],
    },
    {
      headline: 'Berkshire baut Delta-Anteil über zehn Prozent aus',
      summary: [
        'Berkshire Hathaway hat seinen Delta-Anteil seit Ende September um mehr als fünf Millionen Aktien erhöht, wie die Holding am späten Freitag mitteilte. Allein von Mittwoch bis Freitag kaufte Berkshire 3,8 Millionen Aktien für über 308 Millionen Dollar zu durchschnittlich 80,83 Dollar. Der Bestand liegt nun bei 69,6 Millionen Aktien im Wert von rund 5,7 Milliarden Dollar, das sind 10,6 Prozent von Delta. Oberhalb von zehn Prozent muss jede weitere Veränderung binnen zwei Handelstagen gemeldet werden.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Jenseits der Zehn-Prozent-Schwelle werden Positionsänderungen von Großanlegern deutlich schneller öffentlich sichtbar als über die vierteljährliche 13F-Meldung.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['berkshire'],
      sources: [
        {
          label:
            'CNBC, 20.12.2026, 12:30 Uhr GMT: „New Berkshire buys push its Delta stake above 10%“',
          url: 'https://www.cnbc.com/2026/12/20/new-berkshire-buys-push-its-delta-stake-above-10percent.html',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'SEC wirft Schach-Weltverbandspräsidenten Betrug vor',
      summary: [
        'Die US-Börsenaufsicht SEC hat am 4. Dezember Zivilklage gegen den Broker Freedom Holding Corp. und dessen Chef Timur Turlov eingereicht. Der Vorwurf: Gebühren für mehr als 83 Millionen nie beschaffte IPO-Aktien kassiert und diese in Kundendepots als vorhanden ausgewiesen. Der Betrag, den Kunden für US-Aktien zustehen, stieg laut SEC von rund 400 Millionen Dollar 2020 auf etwa 4 Milliarden Dollar. Turlovs Vergütung wuchs im selben Zeitraum von 122.885 auf mehr als 17 Millionen Dollar.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Der Fall zeigt, dass ein Kontoauszug nur so verlässlich ist wie der Broker, der die darin ausgewiesenen Bestände führt.',
      relatedTopics: ['einlagensicherung', 'depot-und-broker'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'wallstreet-online.de, 20.12.2026: „Aktienkäufe vorgetäuscht? Betrugsvorwürfe gegen Weltschachpräsidenten: Es geht um fast 4 Milliarden Dollar“',
          url: 'https://www.wallstreet-online.de/nachricht/21853830-aktienkaeufe-vorgetaeuscht-betrugsvorwuerfe-weltschachpraesidenten-4-milliarden-dollar',
        },
        {
          label: 'SEC, Litigation Release Nr. 26699, 4.12.2026',
          url: 'https://sec.gov/enforcement-litigation/litigation-releases/lr-26699',
        },
      ],
    },
    {
      headline: 'US-Senat billigt schärfere Exportkontrollen für Nvidia-Chips',
      summary: [
        'Der US-Senat hat ein Gesetzespaket zu Chip-Exportkontrollen gebilligt, das Formulierungen aus dem AI Overwatch Act, dem Chip Security Act und dem MATCH Act bündelt – und damit Chip-Exporte an als gegnerisch eingestufte Staaten weiter einschränkt. Die drei Vorlagen waren aus dem diesjährigen Verteidigungshaushalt herausgefallen, der laut CNBC erstmals seit über 60 Jahren nicht verabschiedet wurde. Das Repräsentantenhaus muss noch zustimmen. Im Hintergrund steht eine Untersuchung gegen das Unternehmen Megaspeed wegen mutmaßlich umgeleiteter Nvidia-Chips nach China.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein eigenständiges Gesetzespaket außerhalb des Verteidigungshaushalts zeigt, welche Vorhaben im Kongress eine eigene Mehrheit finden, wenn sie nicht mehr an anderen Streitpunkten hängen.',
      relatedTopics: ['aktien-laender-branchen'],
      relatedSymbols: ['nvidia'],
      sources: [
        {
          label:
            'CNBC, 20.12.2026, 20:06 Uhr GMT: „Senate approves AI chip export control bills amid Nvidia scandal, sends to House“',
          url: 'https://www.cnbc.com/2026/12/20/senate-passed-chip-export-control-bills-nvidia-scandal-china.html',
        },
      ],
    },
  ],
}
