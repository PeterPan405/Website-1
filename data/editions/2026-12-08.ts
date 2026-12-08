import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-08.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-08 03:46 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-08',
  intro:
    'Bundesbankchef Nagel hält eine weitere EZB-Zinserhöhung für wahrscheinlich, während Chinas Importe so schnell wachsen wie seit fünf Jahren nicht mehr.',
  top: [
    {
      headline: 'Bundesbankchef Nagel erwartet im Dezember weiteren EZB-Zinsschritt',
      summary: [
        'Bundesbankchef Nagel erwartet eine weitere EZB-Zinserhöhung. Das sagte er am Montag in Coburg. Der EZB-Rat hatte die Zinsen 2026 bereits im Juni und im September angehoben. Ein weiterer Schritt im Dezember würde niemanden überraschen.',
        'Nagel verwies auf die Energiepreise. Sie liegen über den Annahmen der September-Projektion. Die hatte für 2027 im Schnitt 2,5 Prozent Inflation vorgesehen. Eine Lohn-Preis-Spirale sehe er dagegen nicht.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Eine weitere Zinserhöhung würde Kredite und Anleihen in der Eurozone teurer halten und zeigt, wie stark Energiepreise die Geldpolitik derzeit noch bestimmen.',
      relatedTopics: ['notenbanken-geldpolitik', 'inflation'],
      relatedSymbols: ['eur-usd'],
      sources: [
        {
          label:
            'Handelsblatt, Geldpolitik vom 07.12.2026, 11:24 Uhr: „Nagel: Weitere Zinserhöhung der EZB dürfte niemanden überraschen“',
          url: 'https://www.handelsblatt.com/finanzen/geldpolitik/geldpolitik-weitere-zinserhoehung-der-ezb-duerftelaut-nagel-niemanden-ueberraschen/100275667.html',
        },
      ],
    },
    {
      headline: 'Chinas Importe wachsen so schnell wie seit fünf Jahren nicht mehr',
      summary: [
        'Chinas Importe wachsen so schnell wie lange nicht. Im November legten sie um 41,8 Prozent gegenüber dem Vorjahr zu, das kräftigste Wachstum seit Mai 2021. Volkswirte hatten nur rund 40 Prozent erwartet.',
        'Die Exporte wuchsen dagegen langsamer. Sie legten um 30,2 Prozent zu, nach 35,2 Prozent im Oktober. Es ist der zweite Monat mit nachlassendem Tempo. Der Handelsüberschuss der ersten elf Monate erreichte 1,16 Billionen Dollar.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein schneller wachsender Importüberschuss bei gleichzeitig schwächeren Exporten verändert Chinas Handelsbilanz und den internationalen Druck, mehr auf den eigenen Konsum zu setzen.',
      relatedTopics: ['aktien-laender-branchen'],
      relatedSymbols: [],
      sources: [
        {
          label:
            "CNBC, U.S. Top News vom 08.12.2026, 03:33 Uhr GMT: „China's November imports grow at fastest pace in over five years, outpacing exports for second month“",
          url: 'https://www.cnbc.com/2026/12/08/china-trade-november-export-import.html',
        },
      ],
    },
    {
      headline:
        'Munich Re Ziel eines Hackerangriffs, Nestlé prüft Verdacht auf Cyberattacke',
      summary: [
        'Munich Re ist Ziel eines Hackerangriffs geworden. Das berichtete die Tagesschau am frühen Dienstagmorgen. Nähere Angaben zum Ausmaß lagen zunächst nicht vor.',
        'Auch Nestlé könnte betroffen sein. Der Lebensmittelkonzern prüft eigenen Angaben nach Hinweise auf eine mögliche Cyberattacke. Eine Bestätigung steht noch aus. Erst am Montag hatte ein Cyberangriff die weltweite Batterieproduktion von LG Energy Solution gestoppt.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Die Häufung von Cybervorfällen bei großen Unternehmen binnen wenigen Tagen zeigt, wie verwundbar selbst etablierte Konzerne mit eigener Sicherheitsabteilung sind.',
      relatedTopics: ['risiko-und-rendite'],
      relatedSymbols: ['munich-re', 'nestle'],
      sources: [
        {
          label:
            'tagesschau.de, Wirtschaft vom 08.12.2026, 01:48 Uhr: „Erneut Hackerangriffe auf große Unternehmen“',
          url: 'https://www.tagesschau.de/wirtschaft/unternehmen/hackerangriff-munich-re-100.html',
        },
        {
          label:
            'tagesschau.de, Wirtschaft vom 07.12.2026: „Cyberangriff: LG stoppt weltweite Batterieproduktion“',
          url: 'https://www.tagesschau.de/wirtschaft/lg-batterieproduktion-stopp-cyberangriff-100.html',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'Dürr kappt Prognose für Marge und Auftragseingang 2026',
      summary: [
        'Dürr senkt seine Jahresprognose. Der Anlagenbauer erwartet für 2026 nun eine EBIT-Marge von 4,0 bis 5,0 Prozent, zuvor waren 5,0 bis 6,5 Prozent angepeilt. Auch beim Auftragseingang rechnet Dürr mit weniger: 3,4 bis 3,9 statt 3,8 bis 4,2 Milliarden Euro.',
        'Als Grund nennt Dürr höhere Aufwendungen bei der Tochter BBS Automation. Hinzu kommen mögliche Verschiebungen von Aufträgen ins erste Quartal 2027. Die Umsatzprognose von 3,9 bis 4,3 Milliarden Euro bleibt unverändert.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Eine gesenkte Margenprognose bei unveränderter Umsatzprognose zeigt, dass einzelne Projekte weniger Gewinn abwerfen als geplant, nicht dass weniger verkauft wird.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['dax'],
      sources: [
        {
          label:
            'wallstreet-online.de, EQS-Adhoc vom 08.12.2026, 01:31 Uhr: „Dürr Aktiengesellschaft: Prognose für Auftragseingang und EBIT-Marge 2026 sowie Mittelfristziele für 2030 angepasst“',
          url: 'https://www.wallstreet-online.de/nachricht/21805592-eqs-adhoc-duerr-aktiengesellschaft-prognose-auftragseingang-ebit-marge-2026-mittelfristziele-2030-angepasst',
        },
        {
          label:
            'wallstreet-online.de, EQS-Adhoc vom 08.12.2026, 01:31 Uhr: „Dürr Aktiengesellschaft: 2026 EBIT margin and order intake forecast lowered, mid-term targets for 2030 adjusted“',
          url: 'https://www.wallstreet-online.de/nachricht/21805589-eqs-adhoc-duerr-aktiengesellschaft-2026-ebit-and-order-intake-forecast-lowered-mid-term-targets-for-2030-adjusted',
        },
      ],
    },
    {
      headline: 'Unicredit kommt bei der Commerzbank auf fast 50 Prozent',
      summary: [
        'Unicredit rückt näher an die Commerzbank heran. Der direkte Anteil stieg zum Stichtag 3. Dezember von knapp 27,9 auf knapp 46,3 Prozent. Mit Finanzinstrumenten kommt die italienische Bank auf 49,65 Prozent.',
        'Am 4. Februar steht eine außerordentliche Hauptversammlung an. Unicredit-Chef Andrea Orcel will dort den Aufsichtsrat umbauen. Mehrere Kanzleien prüfen laut einem Handelsblatt-Bericht zugleich mögliche Klagen gegen Unicredit.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Mit fast 50 Prozent direkter Beteiligung kontrolliert Unicredit die Commerzbank schon jetzt weitgehend, während mögliche Klagen zeigen, wie umstritten der Weg dorthin bei einigen Investoren bleibt.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['dax'],
      sources: [
        {
          label:
            'Handelsblatt, Banken vom 07.12.2026, 15:20 Uhr: „Bankenübernahme: Unicredit steigert Commerzbank-Anteil auf fast 50 Prozent“',
          url: 'https://www.handelsblatt.com/finanzen/banken-versicherungen/banken/bankenuebernahme-unicredit-steigert-commerzbank-anteil-auf-fast-50-prozent/100275757.html',
        },
        {
          label:
            'Handelsblatt, Banken vom 07.12.2026, 18:58 Uhr: „Deep Read: „Gute Erfolgsaussichten“ – Investoren und Kanzleien prüfen Klagen gegen Unicredit“',
          url: 'https://www.handelsblatt.com/finanzen/banken-versicherungen/banken/commerzbank-deal-hedgefonds-und-anwaelte-bereiten-klagen-gegen-unicredit-vor/100273266.html',
        },
      ],
    },
  ],
}
