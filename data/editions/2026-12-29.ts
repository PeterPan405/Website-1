import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-29.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-29 00:19 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-29',
  intro:
    'Commerzbanks Aufsichtsrat wehrt sich gegen Unicredit, Lufthansas Tarif scheitert, Rüstungsexporte auf Rekordhöhe, und der Dax trotzt Kuba und Chipgesetz.',
  top: [
    {
      headline: 'Commerzbank-Aufsichtsrat wehrt sich gegen Abwahl durch Unicredit',
      summary: [
        'Der Aufsichtsrat der Commerzbank widersetzt sich seiner geplanten Abwahl durch den Großaktionär Unicredit. Unicredit hält nach eigenen Angaben knapp 50 Prozent der Anteile und will bei einer außerordentlichen Hauptversammlung am 4. Februar neun der zehn Anteilseignervertreter abwählen lassen. Der von Jens Weidmann geführte Aufsichtsrat nennt diesen Schritt nicht geboten.',
        'Sechs der neun vorgeschlagenen Nachfolger arbeiten für Unicredit. Nur Michael Gorriz soll im Gremium bleiben, Unicredit-Chef Andrea Orcel will selbst den Vorsitz übernehmen. Einen Misstrauensantrag gegen den gesamten Vorstand zog Unicredit zurück, nachdem vier der sieben Vorstandsmitglieder ihren Rückzug signalisiert hatten.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Setzt sich Unicredit durch, hätte mit Andrea Orcel erstmals ein ausländischer Bankchef die Kontrolle über den Aufsichtsrat einer deutschen Großbank – ein Testfall für grenzüberschreitende Bankenfusionen in Europa.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['commerzbank', 'unicredit'],
      sources: [
        {
          label: 'Handelsblatt',
          url: 'https://www.handelsblatt.com/finanzen/banken-versicherungen/banken/uebernahme-commerzbank-aufsichtsraete-wehren-sich-gegen-abwahl/100280677.html',
        },
        {
          label: 'Börsen-Zeitung',
          url: 'https://www.boersen-zeitung.de/banken-finanzen/unicredit-stellt-sechs-manager-fuer-commerzbank-aufsichtsrat-vor',
        },
      ],
    },
    {
      headline: 'Deutschland genehmigt Rüstungsexporte in Rekordhöhe',
      summary: [
        'Die Bundesregierung hat für das Jahr 2026 Rüstungsexporte im Wert von 20,71 Milliarden Euro genehmigt. Das ist nach Angaben von tagesschau.de so viel wie nie zuvor in einem Jahr. Größter Empfänger bleibt die Ukraine.',
        'Die Genehmigungen für Ausfuhren nach Israel gelten laut derselben Quelle als umstritten. Weitere Einzelheiten zu einzelnen Rüstungsgütern oder Empfängern nennt die Meldung nicht.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Die Rekordsumme zeigt, wie stark Sicherheitspolitik seit Kriegsbeginn in der Ukraine die deutsche Rüstungsindustrie treibt – und wie umstritten einzelne Lieferungen bleiben.',
      relatedTopics: ['aktien-laender-branchen'],
      relatedSymbols: ['rheinmetall'],
      sources: [
        {
          label: 'tagesschau.de',
          url: 'https://www.tagesschau.de/inland/innenpolitik/rekordjahr-deutsche-ruestungsindustrie-100.html',
        },
      ],
    },
    {
      headline: 'Lufthansa-Flugbegleiter lehnen Tarifpaket ab',
      summary: [
        'Die Tarifeinigung zwischen Lufthansa und der Kabinengewerkschaft UFO ist gescheitert. Nur rund ein Drittel der UFO-Mitglieder stimmte in der Urabstimmung für das ausgehandelte Paket, berichtet tagesschau.de.',
        'Beide Seiten müssen damit neu verhandeln. Nach Angaben derselben Quelle sind weitere Auseinandersetzungen zwischen Lufthansa und der Kabinengewerkschaft nicht ausgeschlossen.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Scheitert auch ein neuer Anlauf, steigt für Reisende das Risiko neuer Auseinandersetzungen im Lufthansa-Kabinenpersonal – ein wiederkehrendes Muster bei der größten deutschen Fluggesellschaft.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['lufthansa'],
      sources: [
        {
          label: 'tagesschau.de',
          url: 'https://www.tagesschau.de/wirtschaft/unternehmen/lufthansa-ufo-tarifstreit-flugbegleiter-100.html',
        },
      ],
    },
    {
      headline: 'US-Häusermarkt: Preise steigen trotz schwacher Nachfrage',
      summary: [
        'Der Verkauf neuer Häuser in den USA fiel im November binnen eines Jahres um rund ein Viertel auf den niedrigsten Stand seit vier Jahren. Der mittlere Preis für neue Häuser stieg im selben Zeitraum um gut zwei Prozent, berichtet CNBC.',
        'Der Verkauf bestehender Häuser erreichte das langsamste Tempo seit Juli 2010. Die Zinsen für 30-jährige Festzinshypotheken liegen seit September über 7 Prozent.',
      ],
      category: 'Geldanlage',
      whyItMatters:
        'Steigende Preise bei sinkender Nachfrage zeigen, wie stark hohe Zinsen und ein knappes Angebot den US-Wohnungsmarkt derzeit auseinandertreiben.',
      relatedTopics: ['immobilien'],
      relatedSymbols: [],
      sources: [
        {
          label: 'CNBC',
          url: 'https://www.cnbc.com/2026/12/28/the-housing-market-is-still-struggling-but-prices-keep-rising-heres-why.html',
        },
      ],
    },
    {
      headline: 'Dax verlängert Rekordlauf trotz Kuba-Angriff und neuem Chipgesetz',
      summary: [
        'Der Dax hat seine Gewinnserie zum sechsten Mal in Folge ausgeweitet und damit den höchsten Stand seit Mitte November erreicht, angeführt von Rheinmetall. An der Wall Street schlossen Dow Jones nahezu unverändert, der S&P 500 gab 0,2 Prozent nach, der Nasdaq Composite 0,4 Prozent. Der US-Kongress hatte zuvor ein Gesetz gegen chinesischen Zugang zu Hochleistungschips verabschiedet, das Präsident Trump nun ohne Unterschrift in Kraft treten lässt.',
        'Der Goldpreis fiel nach dem US-Angriff auf Kuba unter 3.600 Dollar je Feinunze. tagesschau.de berichtet zudem, dass Kryptowährungen unter Druck gerieten, während sich der Dax robust zeigte.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Dass der Dax von Wall Street, Gold und Krypto abweicht, zeigt, wie unterschiedlich Anlageklassen auf dieselbe geopolitische Nachricht reagieren – ein Grund, bei der Einordnung nicht nur auf einen Index zu schauen.',
      relatedTopics: ['boerse'],
      relatedSymbols: ['dax', 'rheinmetall', 'gold'],
      sources: [
        {
          label: 'Handelsblatt',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/marktberichte/dax-aktuell-sechster-gewinntag-in-folge-dax-schliesst-erneut-im-plus/100280554.html',
        },
        {
          label: 'Handelsblatt',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/marktberichte/dow-sp-500-nasdaq-kuba-und-chipgesetz-us-boersen-schliessen-im-minus/100280659.html',
        },
        {
          label: 'Goldreporter',
          url: 'https://www.goldreporter.de/goldpreis-heute-us-angriff-kuba-dollar/marktbericht-gold/264104/',
        },
        {
          label: 'tagesschau.de',
          url: 'https://www.tagesschau.de/wirtschaft/finanzen/marktberichte/marktbericht-dax-kuba-100.html',
        },
      ],
    },
  ],
  further: [],
}
