import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-07.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-07 04:04 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-07',
  intro:
    'Die US-Notenbank entscheidet am Mittwoch über die Zinsen, ein Cyberangriff stoppt LG Energy Solution, und der Bitcoin erholt sich über 46.000 Dollar.',
  top: [
    {
      headline: 'US-Notenbank entscheidet am Mittwoch über weitere Zinserhöhung',
      summary: [
        'Die US-Notenbank tagt am 8. und 9. Dezember zum letzten Mal in diesem Jahr. Die Zinsentscheidung fällt am Mittwoch, laut einer Handelsblatt-Kolumne dürfte der Leitzins zum zweiten Mal in diesem Jahr steigen.',
        'Die US-Inflation sei weiterhin zu hoch, schreibt Kolumnist Andreas Neuhaus. Trotzdem könnte die Erhöhung ein Fehler sein, da es ernst zu nehmende Gegenargumente gebe, die der Text aber nicht benennt.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Eine Zinsentscheidung zwischen hoher Inflation und politischem Druck aus dem Weißen Haus zeigt, dass es für die Notenbank keine bequeme Wahl gibt – unabhängig davon, wer sie kritisiert.',
      relatedTopics: ['notenbanken-geldpolitik', 'inflation'],
      relatedSymbols: ['sp500', 'dax'],
      sources: [
        {
          label:
            'Handelsblatt, Kolumne von Andreas Neuhaus vom 06.12.2026, 13:43 Uhr: „Die Fed steht vor einer Entscheidung, die sie bereuen könnte"',
          url: 'https://www.handelsblatt.com/finanzen/anlagestrategie/kolumnen/geldpolitik-die-fed-steht-vor-einer-entscheidung-die-sie-bereuen-koennte/100273078.html',
        },
      ],
    },
    {
      headline: 'US-Militär legt Tanker vor der Straße von Hormus lahm',
      summary: [
        'Das US-Zentralkommando hat nach eigenen Angaben einen Tanker im Golf von Oman außer Betrieb gesetzt. Das Schiff habe einen iranischen Hafen verlassen und Anweisungen der US-Streitkräfte ignoriert, Verletzte habe es nicht gegeben.',
        'Irans Marine der Revolutionsgarden meldete, fünf Öltanker seien nach Explosionen in der Straße von Hormus in Brand geraten. Irans Außenminister sagte, die Straße könne innerhalb von zwei Tagen wieder öffnen, falls die USA auf iranische Forderungen eingingen. Die Gespräche beider Seiten gelten seit November als festgefahren.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Eine Ölblockade mit Milliardenfolgen und stockende Gespräche zwischen den USA und dem Iran machen die Straße von Hormus zu einem Risiko für den Ölpreis, das sich jederzeit zuspitzen kann.',
      relatedTopics: ['rohstoffe'],
      relatedSymbols: ['brent', 'wti'],
      sources: [
        {
          label:
            'CNBC, 07.12.2026 (Ortszeit): „U.S. says it disabled tanker trying to run Iran blockade as Hormuz talks stall"',
          url: 'https://www.cnbc.com/2026/12/07/iran-trump-war-hormuz-oil.html',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'Cyberangriff legt weltweite Produktion von LG Energy Solution lahm',
      summary: [
        'Der südkoreanische Batteriehersteller LG Energy Solution hat nach einem Cyberangriff die Produktion an allen Standorten weltweit gestoppt. Das Unternehmen habe die Attacke laut der Nachrichtenagentur dpa-AFX am frühen Sonntagmorgen entdeckt und seine Netzwerke vorsorglich abgeschaltet.',
        'Betroffen sind Werke unter anderem in Südkorea, China, Polen und den USA. Einen Termin für den Wiederanlauf gibt es bisher nicht, die wirtschaftlichen Folgen würden noch geprüft.',
      ],
      category: 'Märkte',
      whyItMatters:
        'LG Energy Solution gehört zu den größten Batterieherstellern der Welt. Ein längerer Produktionsausfall dort könnte deshalb auch Autohersteller treffen, die auf seine Batterien angewiesen sind.',
      relatedTopics: ['aktien-laender-branchen'],
      relatedSymbols: ['kospi'],
      sources: [
        {
          label:
            'onvista, dpa-AFX-Meldung vom 07.12.2026, 02:16 Uhr: „Cyberangriff: LG stoppt weltweite Batterieproduktion"',
          url: 'https://www.onvista.de/news/2026/12-07-cyberangriff-lg-stoppt-weltweite-batterieproduktion-0-10-26587738',
        },
      ],
    },
    {
      headline: 'DWS beschränkt Anteilsrücknahmen bei zweitem Immobilienfonds',
      summary: [
        'Die Fondsgesellschaft DWS beschränkt beim offenen Immobilienfonds „Grundbesitz Fokus Deutschland" die Rückgabe von Anteilen. Fällige Aufträge werden ab dem 7. Dezember zunächst nur zu 25 Prozent ausgezahlt.',
        'Es ist bereits der zweite DWS-Immobilienfonds mit solchen Beschränkungen, nachdem im Oktober der größere Europa-Fonds betroffen war. Als Grund nennt DWS steigende Zinsen, die Immobilienwerte unter Druck setzen.',
      ],
      category: 'Geldanlage',
      whyItMatters:
        'Offene Immobilienfonds wirken wie Tagesgeld, sind aber durch Gebäude gedeckt, die sich nicht schnell verkaufen lassen. Steigen Zinsen und wollen viele Anleger gleichzeitig ihr Geld zurück, zeigt sich dieser Unterschied in genau solchen Rücknahmestopps.',
      relatedTopics: ['immobilien', 'fonds'],
      relatedSymbols: ['deutsche-bank'],
      sources: [
        {
          label:
            'WirtschaftsWoche, 07.12.2026: „Immobilienmarkt: Anleger können bei zweitem DWS-Immobilienfonds nur begrenzt Anteile zurückgeben"',
          url: 'https://www.wiwo.de/finanzen/immobilien/immobilienmarkt-anleger-koennen-bei-zweitem-dws-immobilienfonds-nur-begrenzt-anteile-zurueckgeben/100275041.html',
        },
      ],
    },
    {
      headline:
        'Bitcoin erholt sich über 46.000 Dollar nach Beruhigung der KI-Verschlüsselungssorgen',
      summary: [
        'Der Bitcoin ist am Montag in Asien wieder über 46.000 Dollar gestiegen, zuletzt auf rund 46.251 Dollar. Am Samstag war er zeitweise bis auf etwa 40.900 Dollar gefallen, der schwächste Stand seit fast drei Jahren.',
        'Ausgelöst hatte den Ausverkauf eine NSA-Warnung zu Verschlüsselung, die Zwangsliquidationen von mehr als 4,5 Milliarden Dollar auslöste. Anthropic und OpenAI erklärten danach gemeinsam, gefundene Schwächen in alter Verschlüsselung seien für die Öffentlichkeit ungefährlich, was die Sorgen dämpfte.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Eine Sicherheitswarnung und ein beruhigendes Statement zweier KI-Firmen bewegten den Bitcoin-Kurs binnen Tagen zweistellig in beide Richtungen – ein Beleg dafür, wie empfindlich der Kurs auf technische Nachrichten reagiert, deren Tragweite viele Anleger kaum selbst einschätzen können.',
      relatedTopics: ['bitcoin-krypto'],
      relatedSymbols: ['bitcoin'],
      sources: [
        {
          label:
            'CNBC, 07.12.2026 (Ortszeit): „Bitcoin rebounds past $46,000 as AI labs calm encryption panic, but choppy trading ahead"',
          url: 'https://www.cnbc.com/2026/12/07/bitcoin-rebounds-ai-encryption.html',
        },
      ],
    },
  ],
}
