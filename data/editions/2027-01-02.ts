import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2027-01-02.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2027-01-02 00:13 UTC
 */
export const edition: DailyEdition = {
  date: '2027-01-02',
  intro:
    'EU und Indonesien senken Zölle, ein Rekord-El-Niño verteuert Lieferketten, New York reguliert KI-Konzerne – und die USA greifen den Iran an.',
  top: [
    {
      headline: 'EU und Indonesien heben viele Zölle füreinander auf',
      summary: [
        'Zwischen der EU und Indonesien gelten seit dem 1. Januar ein neues Handelsabkommen und ein Investitionsschutzabkommen vorläufig.',
        'Der Rat der EU hatte die Unterzeichnung und die vorläufige Anwendung am 18. November 2026 freigegeben.',
        'Unterschrieben wurde das Abkommen drei Tage später in Brüssel.',
        'Bis zu 98,5 Prozent aller Zolllinien sollen langfristig wegfallen.',
        '96 Prozent der indonesischen Zölle verschwinden innerhalb von fünf Jahren, darunter Zölle von bis zu 50 Prozent auf EU-Autos.',
        'Ausgenommen bleiben unter anderem Reis, Zucker und Ethanol.',
        'Das beidseitige Handelsvolumen lag 2025 bei rund 29 Milliarden Euro.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Für deutsche Exporteure und Anleger in exportorientierten Branchen sinken Handelskosten, während die EU ihre Lieferketten über die USA hinaus breiter aufstellt.',
      relatedTopics: ['aktien-laender-branchen', 'wie-funktioniert-der-markt'],
      relatedSymbols: ['euro-stoxx-50'],
      sources: [
        {
          label: 'onvista, News-Ticker vom 01.01.2027, 15:22 Uhr',
          url: 'https://www.onvista.de/news/2027/01-01-eu-und-indonesien-bauen-zoelle-ab-0-10-26598850',
        },
        {
          label: 'ieu-monitoring.com, Meldung zur Ratsentscheidung vom 18. November 2026',
          url: 'https://ieu-monitoring.com/editorial/indonesia-eu-council-authorises-signature-and-provisional-application-of-business-deals/1255076/',
        },
      ],
    },
    {
      headline: 'Rekord-El-Niño lässt Fracht- und Lebensmittelkosten steigen',
      summary: [
        'Die Weltorganisation für Meteorologie WMO meldet das stärkste El Niño seit Beginn der Aufzeichnungen 1950.',
        'Generalsekretärin Celeste Saulo sagte, der Organisation gingen für dieses Ereignis die Superlative aus.',
        'Die Wassertemperatur im tropischen Pazifik lag zwischen Dezember und Februar rund 3,6 Grad Celsius über dem langjährigen Mittel.',
        'Am Panama-Kanal senkte die Behörde nach dem trockensten November der Aufzeichnungsgeschichte am 27. Dezember die zulässige Schiffstiefe um einen Fuß.',
        'Hapag-Lloyd-Sprecher Nils Haupt rechnet bei Umwegen mit bis zu drei Millionen Dollar Mehrkosten je Fahrt.',
        'Die Weltbank erwartete im Oktober 2026 für 2027 einen Anstieg der Lebensmittelpreise um 7 Prozent, für 2026 um 10 Prozent.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Steigende Fracht- und Lebensmittelkosten wirken wie eine zusätzliche Inflationsquelle, unabhängig von den Zinsentscheidungen der Notenbanken.',
      relatedTopics: ['rohstoffe', 'inflation'],
      relatedSymbols: ['msci-world'],
      sources: [
        {
          label: 'CNBC, Artikel vom 01.01.2027, 05:01 Uhr',
          url: 'https://www.cnbc.com/2027/01/01/el-nino-shipping-costs-food-prices-2027.html',
        },
        {
          label: 'World Bank Blogs, Commodity Markets Outlook vom Oktober 2026',
          url: 'https://blogs.worldbank.org/en/developmenttalk/overlapping-shocks--risks-to-global-food-markets-in-2027',
        },
      ],
    },
    {
      headline: 'New York verpflichtet große KI-Entwickler zu Meldepflichten',
      summary: [
        'Seit dem 1. Januar gilt in New York der RAISE Act für große Entwickler von KI-Basismodellen.',
        'Kritische Sicherheitsvorfälle müssen Unternehmen binnen 72 Stunden an die neue DIGIT-Stelle der New Yorker Finanzaufsicht melden.',
        'Kalifornien gibt Unternehmen für vergleichbare Fälle 15 Tage Zeit.',
        'Laut CNBC haben sich sechs Unternehmen als große Entwickler registriert: Anthropic, Google, Meta, Microsoft, OpenAI und SpaceX Super Intelligence.',
        'Gouverneurin Kathy Hochul bezeichnete das Gesetz als richtungsweisend für die Regulierung Künstlicher Intelligenz.',
        'Offenlegungserklärungen sind ab dem 1. Januar 2027 alle zwei Jahre fällig, wie die Finanzaufsicht mitteilte.',
      ],
      category: 'Steuern & Recht',
      whyItMatters:
        'Die Vorschrift betrifft auch deutsche Anleger in US-Technologiewerten, weil Meldepflichten und mögliche Sanktionen die Kosten großer KI-Entwickler erhöhen können.',
      relatedTopics: ['boerse'],
      relatedSymbols: ['nasdaq-100'],
      sources: [
        {
          label: 'CNBC, Artikel vom 01.01.2027',
          url: 'https://www.cnbc.com/2027/01/01/new-york-raise-act-ai-safety-incident-reporting.html',
        },
        {
          label:
            'New York State Department of Financial Services, Pressemitteilung vom 21.09.2026',
          url: 'https://www.dfs.ny.gov/reports_and_publications/press_releases/pr20260921',
        },
      ],
    },
    {
      headline: 'Bundesbank hebt Basiszinssatz auf 2,02 Prozent an',
      summary: [
        'Die Bundesbank hob den Basiszinssatz zum 1. Januar von 1,52 auf 2,02 Prozent an.',
        'Grundlage ist die Zinsentscheidung der EZB vom 17. Dezember, die alle drei Leitzinsen um 0,25 Prozentpunkte erhöhte.',
        'Der Hauptrefinanzierungssatz der EZB liegt seither bei 2,90 Prozent.',
        'Für Verbraucher steigt der gesetzliche Verzugszins auf 7,02 Prozent im Jahr.',
        'Bei Geschäften ohne Verbraucherbeteiligung sind es 11,02 Prozent.',
        'Die nächste planmäßige Anpassung des Basiszinssatzes folgt zum 1. Juli 2027.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Ein höherer Basiszinssatz verteuert Zahlungsverzug für Verbraucher und Unternehmen gleichermaßen und spiegelt die härtere Geldpolitik der EZB wider.',
      relatedTopics: ['notenbanken-geldpolitik', 'zinseszins'],
      relatedSymbols: ['dax'],
      sources: [
        {
          label: 'Deutsche Bundesbank, Pressemitteilung vom 22.12.2026',
          url: 'https://www.bundesbank.de/de/presse/pressemitteilungen/bekanntgabe-des-basiszinssatzes-zum-1-januar-2027-anpassung-auf-2-02--1019710',
        },
        {
          label: 'MTR Legal Rechtsanwälte, Meldung vom 24.12.2026',
          url: 'https://www.mtrlegal.com/magazin/basiszinssatz-steigt-ab-januar-2027-auf-2-02-prozent/',
        },
      ],
    },
    {
      headline: 'Trump lässt Iran angreifen, nur Stunden nach seinem Dementi',
      summary: [
        'Am Neujahrstag sagte Trump in Mar-a-Lago, neue Angriffe auf den Iran stünden nicht unmittelbar bevor.',
        'Wenige Stunden später meldeten die USA gemeinsam mit Israel Luftschläge gegen Ziele im Iran.',
        'Trump schrieb auf Truth Social von einem Angriff, wie man ihn kaum je gesehen habe.',
        'Das israelische Militär erklärte, die gemeinsame Operation solle Irans Atomprogramm zurückwerfen.',
        'Irans Außenminister Araghchi hatte zuvor erklärt, sein Land sei vollständig bereit, zu reagieren.',
        'Der designierte Sprecher des US-Repräsentantenhauses, Hakeem Jeffries, kündigte ein Gesetz gegen den Krieg an.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Eine Eskalation am Golf trifft unmittelbar die Ölversorgung durch die Straße von Hormus und kann Preise für Rohstoffe und Schifffahrt weiter bewegen.',
      relatedTopics: ['rohstoffe'],
      relatedSymbols: ['brent'],
      sources: [
        {
          label: 'CNBC, Artikel vom 02.01.2027, 00:07 Uhr GMT',
          url: 'https://www.cnbc.com/2027/01/01/us-launches-airstrikes-against-iran.html',
        },
        {
          label: 'wallstreet-online.de, dpa-AFX-Meldung vom 01.01.2027, 11:05 Uhr',
          url: 'https://www.wallstreet-online.de/nachricht/21908970-trump-entkraeftet-spekulationen-kurz-bevorstehenden-iran-angriffen',
        },
      ],
    },
  ],
  further: [],
}
