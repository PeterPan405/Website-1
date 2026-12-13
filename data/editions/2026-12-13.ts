import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-13.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-13 00:14 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-13',
  intro:
    'Trump unterschreibt ein Übergangsbudget, Kanada und Indien senken ihre Zölle fast vollständig, und Vonovia stellt seinen Neubau komplett ein.',
  top: [
    {
      headline: 'Kanada und Indien schließen Freihandelsabkommen vor G20-Gipfel',
      summary: [
        'Kanada und Indien haben ein Freihandelsabkommen geschlossen. Premier Mark Carney und Premierminister Narendra Modi gaben es am Samstag bekannt. Mehr als 95 Prozent der gegenseitigen Zölle sollen entfallen. Der Abschluss kommt kurz vor dem G20-Gipfel in Florida, der am Montag beginnt. Dort will Trump ein Handelsabkommen mit Vietnam unterschreiben und sich mit Chinas Präsident Xi Jinping treffen. Carney nannte das Abkommen eines der umfassendsten, die Indien je verhandelt hat.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Je breiter Länder ihre Handelspartner streuen, desto weniger hängt ihre Wirtschaft von der Zollpolitik eines einzelnen Landes ab.',
      relatedTopics: ['aktien-laender-branchen'],
      relatedSymbols: ['nifty-50', 'tsx-composite'],
      sources: [
        {
          label:
            'onvista.de (dpa-AFX), "Kanada und Indien schließen Freihandelsabkommen", 12.12.2026, 23:12 Uhr',
          url: 'https://www.onvista.de/news/2026/12-12-kanada-und-indien-schliessen-freihandelsabkommen-0-10-26591232',
        },
        {
          label:
            'CNBC, "Trump expected to sign Vietnam trade deal and meet China\'s Xi at G20 summit", 12.12.2026',
          url: 'https://www.cnbc.com/2026/12/12/trump-expected-to-sign-vietnam-trade-deal-meet-xi-at-g20-summit.html',
        },
      ],
    },
    {
      headline: 'Vonovia wickelt Neubautochter Buwog komplett ab',
      summary: [
        'Vonovia wickelt seine Neubautochter Buwog in Deutschland komplett ab. Rund 350 Stellen sind betroffen. Der Dax-Konzern hatte im Sommer noch bis zu 70.000 zusätzliche Wohnungen angekündigt. Im vergangenen Jahr baute er aber nur 2.090 Wohnungen, bundesweit entstanden 206.600. Das Bundesinstitut für Bau-, Stadt- und Raumforschung schätzt den jährlichen Bedarf auf 320.000 Wohnungen, erwartet werden dieses Jahr 185.000. Höhere Baukosten und Zinsen haben Neubau für Vonovia unrentabel gemacht.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ob sich Neubau rechnet, hängt stärker von Zinsen und Baukosten ab als von der Nachfrage – das zeigt sich hier an einem der größten Vermieter Europas.',
      relatedTopics: ['immobilien'],
      relatedSymbols: ['vonovia', 'dax'],
      sources: [
        {
          label:
            'Handelsblatt, "Immobilien: Was hinter Vonovias harter Kehrtwende im Wohnungsbau steckt", 11.12.2026, 13:06 Uhr',
          url: 'https://www.handelsblatt.com/finanzen/immobilien/immobilien-was-hinter-vonovias-harter-kehrtwende-im-wohnungsbau-steckt/100276898.html',
        },
        {
          label:
            'WirtschaftsWoche, "Wohnungskonzern: Das Problem an Vonovias Neubau-Aus ist nicht Vonovia", 12.12.2026, 12:00 Uhr',
          url: 'https://www.wiwo.de/finanzen/immobilien/vonovia-warum-das-problem-am-neubau-aus-nicht-der-wohnkonzern-ist/100277009.html',
        },
      ],
    },
    {
      headline: 'Amazon stellt mit Fauna den Hausroboter Sprout vor',
      summary: [
        'Amazon zeigt den Hausroboter Sprout seiner Robotik-Tochter Fauna, die der Konzern im März 2026 übernommen hatte. Sprout ist gut einen Meter groß und wiegt rund 23 Kilogramm. Käuflich ist er bislang nur für Entwickler und Forschungseinrichtungen wie Nvidia, Disney und die Universitäten Stanford und MIT. Fauna-Chef Rob Cochran nennt als Ziel einen Roboter in jedem Haushalt. Die Bank Morgan Stanley schätzt den Markt für humanoide Roboter bis 2050 auf mehr als 5 Billionen Dollar.',
      ],
      category: 'Geldanlage',
      whyItMatters:
        'Zwischen einer Billionen-Dollar-Prognose für 2050 und einem frühen Entwicklermodell liegt eine große Spanne – solche Bewertungen preisen vor allem Erwartungen ein.',
      relatedTopics: ['anlegerpsychologie'],
      relatedSymbols: ['amazon'],
      sources: [
        {
          label:
            "CNBC, \"Amazon's Fauna wants to build 'robots for everyone.' Its humanoids still have a way to go\", 12.12.2026",
          url: 'https://www.cnbc.com/2026/12/12/amazons-fauna-is-building-robots-for-everyone-its-still-early.html',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'Cyberangriff trifft Ryanair, Wizz Air und Jet2',
      summary: [
        'Mehrere Fluggesellschaften sind offenbar Opfer von Cyberangriffen geworden. Betroffen sind Ryanair, Wizz Air und Jet2. Hunderttausende Kunden sind betroffen. Wizz Air fordert seine Kunden auf, ihre Passwörter zu ändern. Bei Ryanair und Jet2 ist ein gemeinsamer Zahlungsdienstleister betroffen. Wer hinter den Angriffen steckt, geht aus der Meldung nicht hervor, sie ist bislang nur von einer Quelle bestätigt.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein Zahlungsdienstleister, der mehreren Fluggesellschaften zugleich dient, macht aus einem einzelnen Vorfall ein Risiko für viele Kunden auf einmal.',
      relatedTopics: ['risiko-und-rendite'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'tagesschau.de, "Cyberangriff auf Fluggesellschaften Ryanair, Wizz Air und Jet2", 12.12.2026, 5:00 Uhr',
          url: 'https://www.tagesschau.de/wirtschaft/unternehmen/ryanair-wizzair-cyberangriff-100.html',
        },
        {
          label:
            'CNBC, "Bill Gates says cyberattacks will be \'happening every week\' as AI proliferates", 11.12.2026',
          url: 'https://www.cnbc.com/2026/12/11/bill-gates-cyberattacks-warning.html',
        },
      ],
    },
    {
      headline: 'Trump unterschreibt Haushaltsgesetz, Shutdown vorerst abgewendet',
      summary: [
        'US-Präsident Donald Trump hat am Samstag ein Übergangsbudget unterschrieben. Ein dritter Shutdown des Jahres 2026 ist damit abgewendet. Das Gesetz finanziert Legislative, Militärbau und Veteranenministerium für ein ganzes Jahr. Für die übrigen Behörden gilt eine Übergangsfinanzierung bis zum 19. März 2027. Der Senat hatte zuvor mit 82 zu 14 Stimmen zugestimmt. Ein Zusatzantrag der Demokraten zur Iran-Finanzierung scheiterte an den Republikanern.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Haushaltsstreit in Washington ist zu einem wiederkehrenden Muster geworden und zeigt, wie eng US-Fiskalpolitik mit Dollar und Zinsen zusammenhängt.',
      relatedTopics: ['schulden-und-kredit'],
      relatedSymbols: ['dow-jones', 'sp500'],
      sources: [
        {
          label:
            'CNBC, "Trump signs funding bill to avoid government shutdown", 12.12.2026',
          url: 'https://www.cnbc.com/2026/12/12/trump-signs-funding-bill-to-avoid-government-shutdown.html',
        },
      ],
    },
  ],
}
