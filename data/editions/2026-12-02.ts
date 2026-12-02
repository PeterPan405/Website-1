import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-02.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-02 00:18 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-02',
  intro:
    'Warren Buffett ist gestorben, Nvidia-Chef Huang äußert sich vor dem Kongress, und Ford beendet die Autoproduktion in Köln.',
  top: [
    {
      headline: 'Investorenlegende Warren Buffett ist gestorben',
      summary: [
        'Warren Buffett ist tot. Der Gründer von Berkshire Hathaway starb im Alter von 96 Jahren. Das meldeten mehrere Nachrichtenagenturen übereinstimmend, darunter dpa, Reuters und AP.',
        'Buffett hatte die operative Führung bereits Anfang 2026 an seinen langjährigen Vize Greg Abel abgegeben und blieb seither Chairman des Verwaltungsrats.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Buffetts Erfolg beruhte auf jahrzehntelangem Festhalten an einfachen, verständlichen Geschäftsmodellen – ein Beleg dafür, dass am Kapitalmarkt Geduld oft mehr zählt als kurzfristiges Timing.',
      relatedTopics: ['aktie', 'anlegerpsychologie'],
      relatedSymbols: ['berkshire'],
      sources: [
        {
          label:
            'onvista, News-Ticker (dpa-AFX) vom 1.12.2026, 23:32 Uhr: „Legendärer US-Investor Warren Buffett gestorben“',
          url: 'https://www.onvista.de/news/2026/12-01-legendaerer-us-investor-warren-buffett-gestorben-0-10-26584327',
        },
        {
          label:
            'CNBC, 2.12.2026, 00:04 Uhr GMT: „Warren Buffett, the billionaire sage of investing, dies at age 96“',
          url: 'https://www.cnbc.com/2026/12/01/warren-buffett-dies-at-age-96.html',
        },
      ],
    },
    {
      headline: 'Nvidia-Chef Huang weist Spionagevorwurf vor dem Kongress zurück',
      summary: [
        'Nvidia-Chef Jensen Huang hat vor seinem Auftritt im US-Kongress einen Spionagevorwurf zurückgewiesen. Er sagte laut CNBC, er glaube nicht, dass eine Managerin des Unternehmens Megaspeed für einen chinesischen Geheimdienst spioniert habe.',
        'Ein republikanischer Senator drohte zugleich, US-Handelsminister Lutnick vorzuladen, falls dieser nicht zu seinem Umgang mit dem Fall aussagt.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Nvidia zählt zu den größten Unternehmen der Welt nach Börsenwert – persönliche und politische Fragen rund um die Führung wirken deshalb auf den gesamten Markt zurück.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['nvidia'],
      sources: [
        {
          label:
            'tagesschau.de, Wirtschaft vom 1.12.2026, 17:03 Uhr: „Vor Befragung im Kongress: Nvidia-Chef Huang weist Vorwürfe zurück“',
          url: 'https://www.tagesschau.de/wirtschaft/digitales/huang-nvidia-anhoerungen-kongress-usa-102.html',
        },
        {
          label:
            "CNBC, 1.12.2026, 22:36 Uhr GMT: „GOP Sen. says he'd subpoena Lutnick if he refuses to testify on Nvidia“",
          url: 'https://www.cnbc.com/2026/12/01/lutnick-senate-testimony-nvidia-huang.html',
        },
      ],
    },
    {
      headline: 'Ford beendet nach 100 Jahren die Autoproduktion in Köln',
      summary: [
        'Ford stellt 2028 die Fahrzeugproduktion im Kölner Werk Niehl ein. Rund 2.300 Stellen sind betroffen, nach rund hundert Jahren endet damit die Ford-Fertigung in Deutschland.',
        'Als Grund nannte der Autobauer anhaltende Verluste. Für das Produktionsende rechnet Ford mit Sonderbelastungen von bis zu 2,2 Milliarden Dollar.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Sonderbelastungen für eine Werksschließung werden sofort verbucht, auch wenn sich die eigentlichen Kosten über Jahre verteilen – anders als laufende operative Verluste.',
      relatedTopics: ['aktie'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'tagesschau.de, Wirtschaft vom 1.12.2026, 12:35 Uhr: „US-Autohersteller Ford beendet 2028 Autoproduktion in Köln“',
          url: 'https://www.tagesschau.de/wirtschaft/unternehmen/ford-einstellung-produktion-koeln-100.html',
        },
        {
          label:
            'CNBC, 1.12.2026, 15:07 Uhr GMT: „Ford to end vehicle production in Germany, take up to $2.2 billion in charges“',
          url: 'https://www.cnbc.com/2026/12/01/ford-vehicle-production-germany-charges.html',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'Lufthansa und UFO beenden Tarifstreit beim Kabinenpersonal',
      summary: [
        'Lufthansa und die Flugbegleitergewerkschaft UFO haben ihren Tarifkonflikt beendet. Das berichtete die Tagesschau – bislang die einzige verfügbare Quelle dafür.',
        'Das Kabinenpersonal soll mehr Lohn und mehr Schutz erhalten. Konkrete Zahlen zur Höhe nannte die Tagesschau nicht.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Höhere Personalkosten durch einen Tarifabschluss schmälern kurzfristig die Marge, zählen aber zu den planbaren Kosten – anders als etwa stark schwankende Treibstoffpreise.',
      relatedTopics: ['aktie'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'tagesschau.de, Wirtschaft vom 1.12.2026, 12:27 Uhr: „Lufthansa und Flugbegleitergewerkschaft UFO erzielen Tarifeinigung“',
          url: 'https://www.tagesschau.de/wirtschaft/unternehmen/lufthansa-tarifeinigung-102.html',
        },
      ],
    },
    {
      headline: 'Trade Republic lockt Neukunden mit fünf Prozent aufs Tagesgeld',
      summary: [
        'Die Neobank Trade Republic bietet neuen Kunden ab sofort fünf Prozent Zinsen auf ihr Tagesgeld. Das Angebot ist zeitlich befristet und gedeckelt, wie WirtschaftsWoche und Handelsblatt berichten.',
        'Bislang hatte sich Trade Republic solche Lockangebote für Neukunden gespart. Nach Einschätzung der WirtschaftsWoche rückt der Neobroker damit näher an klassische Banken heran.',
      ],
      category: 'Geldanlage',
      whyItMatters:
        'Befristete Lockzinsen sagen wenig über die dauerhafte Verzinsung aus. Wer vergleicht, sollte auf die Konditionen nach Ablauf der Aktion achten und auf die Einlagensicherung.',
      relatedTopics: ['tagesgeld'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'wiwo.de, 1.12.2026, 11:37 Uhr: „Neobroker: Trade Republic verhält sich wie eine stinknormale Bank – im negativen Sinne“',
          url: 'https://www.wiwo.de/finanzen/geldanlage/trade-republic-5-prozent-zinsen-fuer-sparer-doch-die-aktion-hat-haken/100274013.html',
        },
        {
          label:
            'handelsblatt.com, Altersvorsorge + Sparen vom 1.12.2026, 12:53 Uhr: „Sparcheck: Trade Republic bietet fünf Prozent Zinsen auf Tagesgeld – doch wie gut ist das Angebot?“',
          url: 'https://www.handelsblatt.com/finanzen/vorsorge/altersvorsorge-sparen/tagesgeld-fuenf-prozent-zinsen-wie-gut-ist-das-angebot-von-trade-republic/100274054.html',
        },
      ],
    },
  ],
}
