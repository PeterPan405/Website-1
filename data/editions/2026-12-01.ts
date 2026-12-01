import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-01.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-01 00:18 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-01',
  intro:
    'Die Inflation in Deutschland sinkt weiter, doch die EZB dürfte die Zinsen anheben. Dazu: OPEC-Streit, Kongos Kobalt-Stopp und mehr Zinsen bei der Allianz.',
  top: [
    {
      headline: 'Verbraucherpreise steigen im November nur noch um 2,6 Prozent',
      summary: [
        'Die Teuerung in Deutschland lässt weiter nach. Die Verbraucherpreise stiegen im November nur noch um 2,6 Prozent, nach 2,8 Prozent im Oktober. Das meldete das Statistische Bundesamt in einer ersten Schätzung. Energie blieb mit plus 9,6 Prozent weiter ein Treiber. Die Kerninflation ohne Nahrungsmittel und Energie zog dagegen leicht an, von 2,1 auf 2,2 Prozent.',
        'Die Europäische Zentralbank dürfte trotzdem an ihrem Kurs festhalten. Nach Berichten aus dem EZB-Rat könnte sie die Leitzinsen Mitte Dezember zum dritten Mal in diesem Jahr anheben. Der Zins stünde dann bei 2,75 Prozent.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Der Blick auf die Kerninflation erklärt, warum eine fallende Gesamtrate nicht automatisch niedrigere Zinsen bedeutet: Notenbanken reagieren auf die erwartete Preisentwicklung, nicht nur auf die Vergangenheit.',
      relatedTopics: ['inflation', 'notenbanken-geldpolitik'],
      relatedSymbols: ['dax'],
      sources: [
        {
          label:
            'tagesschau.de, Meldung vom 30.11.2026, 15:27 Uhr: „Deutsche Inflationsrate sinkt im November auf 2,6 Prozent“',
          url: 'https://www.tagesschau.de/wirtschaft/verbraucher/inflation-november-erste-schaetzung-102.html',
        },
        {
          label:
            'handelsblatt.com, Geldpolitik vom 30.11.2026, 15:25 Uhr: „EZB: Kaum noch Zweifel an Leitzinserhöhung – trotz sinkender Inflation“',
          url: 'https://www.handelsblatt.com/finanzen/geldpolitik/ezb-kaum-noch-zweifel-an-leitzinserhoehung-trotz-sinkender-inflation/100271251.html',
        },
      ],
    },
    {
      headline: 'OPEC+ vertagt Streit über Förderquoten auf Juni 2027',
      summary: [
        'Die OPEC+ hat sich am Sonntag nicht auf neue Förderquoten für das Jahr 2027 geeinigt. Die Entscheidung verschob das Bündnis auf Juni 2027. Auslöser ist ein Streit über die geprüften Förderkapazitäten einzelner Mitglieder. Irak und Kasachstan halten die für sie ermittelten Werte für zu niedrig.',
        'Nach Angaben von Reuters erwägt Irak deshalb eine Aussetzung oder den Austritt aus der OPEC. Das irakische Ölministerium wies das zurück. Saudi-Arabiens Energieminister Prinz Abdulaziz bin Salman sagte dem Sender CNBC, die Zusammenarbeit im Kartell bleibe wichtig für die Stabilität des Marktes.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Seit 2019 haben mit Katar, Ecuador, Angola und den Emiraten schon vier Länder die OPEC verlassen – ein Austritt des Irak würde die Fähigkeit des Kartells schwächen, den Ölpreis über gemeinsame Fördermengen zu steuern.',
      relatedTopics: ['rohstoffe'],
      relatedSymbols: ['brent', 'wti'],
      sources: [
        {
          label:
            'CNBC, Meldung vom 30.11.2026, 22:55 Uhr MEZ (19:55 Uhr GMT): „Saudi Energy Minister says OPEC is not breaking up after report Iraq is considering leaving“',
          url: 'https://www.cnbc.com/2026/11/30/opec-iraq-membership-saudi-energy-minister.html',
        },
        {
          label:
            'wallstreet-online.de, Meldung vom 30.11.2026: „Das Ölkartell wankt – Verliert die OPEC die Kontrolle über den Ölmarkt?“',
          url: 'https://www.wallstreet-online.de/nachricht/21768452-oelkartell-wankt-verliert-opec-kontrolle-oelmarkt',
        },
      ],
    },
    {
      headline: 'Kongo stoppt Kobalt-Exporte, um Preise zu stützen',
      summary: [
        'Die Demokratische Republik Kongo hat ein Exportverbot für Kobalt verhängt. Es gilt seit Montag für Kobalt aus industriellen Minen und aus dem Kleinbergbau. Das teilte die Rohstoffbehörde Arecoms mit. Ein Enddatum nennt die Behörde nicht. Das Land fördert nach eigenen Angaben rund drei Viertel des weltweit geförderten Kobalts.',
        'Schon 2025 hatte der Kongo ein ähnliches Exportverbot erlassen. Nach Daten des Marktbeobachters Fastmarkets stieg der Preis für Kobalthydroxid danach zunächst auf mehr als das Vierfache. Seit dem Hoch im April ist er wieder auf etwa die Hälfte gefallen.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Kobalt ist zentral für Akkus in Elektroautos und Elektronik. Nach dem Eingriff 2025 zogen die Preise zunächst stark an, bevor sie sich wieder abschwächten – ein Beispiel dafür, wie wenig ein Angebotsschock allein über die Dauer eines Preisanstiegs sagt.',
      relatedTopics: ['rohstoffe'],
      relatedSymbols: [],
      sources: [
        {
          label:
            'handelsblatt.com, Devisen + Rohstoffe vom 30.11.2026, 15:17 Uhr: „Rohstoffe: Kongo stoppt Kobaltexporte – und will so die Preise treiben“',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/devisen-rohstoffe/rohstoffe-kongo-stoppt-kobaltexporte-und-will-so-die-preise-treiben/100273774.html',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'Allianz zahlt 2027 bis zu 4,1 Prozent Zinsen',
      summary: [
        'Die Allianz erhöht die Verzinsung ihrer Lebensversicherungen für das kommende Jahr. Bei den neueren, kapitalmarktnahen Verträgen steigt die Gesamtverzinsung auf bis zu 4,1 Prozent. Das kündigte Allianz-Vorstand Volker Priebe an. Bei klassischen Policen mit garantierter Mindestrendite steigt der Satz von 3,5 auf 3,8 Prozent.',
        'Vier Prozent Zinsen gab es bei der Allianz zuletzt im Jahr 2016. Die Ratingagentur Assekurata erwartet für die gesamte Branche einen Anstieg der laufenden Verzinsung auf 2,7 bis 2,8 Prozent.',
      ],
      category: 'Vorsorge',
      whyItMatters:
        'Die Gesamtverzinsung setzt sich aus Garantiezins, laufender Überschussbeteiligung und einem Schlussüberschuss zum Vertragsende zusammen – nur der erste Teil ist dem Kunden vorab sicher, der Rest hängt von der Geschäftsentwicklung ab.',
      relatedTopics: ['rente'],
      relatedSymbols: ['allianz'],
      sources: [
        {
          label:
            'wiwo.de, Vorsorge vom 30.11.2026, 11:47 Uhr: „Lebensversicherung der Allianz: Hürde genommen – Versicherung zahlt mehr als vier Prozent“',
          url: 'https://www.wiwo.de/finanzen/vorsorge/lebensversicherung-der-allianz-huerde-genommen-versicherung-zahlt-mehr-als-vier-prozent/100273723.html',
        },
      ],
    },
    {
      headline: 'JD.com bietet 4,60 Euro je Ceconomy-Aktie',
      summary: [
        'Die JD-Tochter Jingdong Holding Germany bietet 4,60 Euro je Ceconomy-Aktie. Das Angebot richtet sich an alle Anteile, die JD.com noch nicht hält. Ziel ist ein Delisting der Muttergesellschaft von MediaMarkt und Saturn. Vorstand und Aufsichtsrat von Ceconomy unterstützen das Angebot und wollen es den Aktionären zur Annahme empfehlen.',
      ],
      category: 'Geldanlage',
      whyItMatters:
        'Ein Delisting-Angebot ist meist der letzte Schritt, nachdem ein Großaktionär schon die Mehrheit erreicht hat: Der Rückzug von der Börse senkt Kosten und Berichtspflichten, verringert aber die Möglichkeiten freier Aktionäre, ihre Anteile am Markt zu handeln.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['dax'],
      sources: [
        {
          label:
            'wiwo.de, Börse vom 30.11.2026, 19:34 Uhr: „Delisting: JD.com bietet 4,60 Euro je Ceconomy-Aktie“',
          url: 'https://www.wiwo.de/finanzen/boerse/delisting-jd.com-bietet-460-euro-je-ceconomy-aktie/100273900.html',
        },
      ],
    },
  ],
}
