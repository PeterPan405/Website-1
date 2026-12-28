import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2026-12-28.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2026-12-28 04:21 UTC
 */
export const edition: DailyEdition = {
  date: '2026-12-28',
  intro:
    'Trump attackiert die Notenbank, die USA erwägen einen Schlag gegen Kuba, eine IW-Umfrage zu Jobs, Milliarden für Indiens Banken und Anklage gegen Megaspeed.',
  top: [
    {
      headline: 'Trump nennt die US-Notenbank „größten Feind“ der USA',
      summary: [
        'Donald Trump hat die US-Notenbank in der Nacht zum Sonntag als größten und gefährlichsten Feind der USA bezeichnet und erneut deutlich niedrigere Zinsen gefordert. Die Notenbank hatte den Leitzins erst am 9. Dezember auf 4,00 bis 4,25 Prozent angehoben, bei einer Inflation von 3,7 Prozent im November.',
        'Die Zinskosten des Bundes beliefen sich im Haushaltsjahr bis September 2026 auf 1,05 Billionen Dollar, den drittgrößten Posten nach Sozialversicherung und Medicare. Am Montag stehen zudem die US-Großhandelslagerbestände und der Dallas-Fed-Index zur verarbeitenden Industrie an.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Wie unabhängig die Notenbank bleibt, beeinflusst langfristig Zinsen, Kredite und den Wert des Dollars – und damit auch Anlagen weltweit.',
      relatedTopics: ['notenbanken-geldpolitik', 'inflation'],
      relatedSymbols: ['sp500'],
      sources: [
        {
          label: 'CNBC',
          url: 'https://www.cnbc.com/2026/12/28/trump-fed-rates-inflation-warsh.html',
        },
      ],
    },
    {
      headline: 'USA erwägen offenbar einen Militärschlag gegen Kuba',
      summary: [
        'US-Präsident Donald Trump hat seine Drohungen gegen Kuba verschärft und in einem Interview mit Fox News von einer Chance gesprochen, Kuba zu befreien. Das Wall Street Journal berichtete zuvor, er erwäge auch gezielte Angriffe auf Kubas Führung oder Militär.',
        'Mehrere Kongressabgeordnete beider Parteien warnten vor einem neuen Krieg so kurz nach dem noch laufenden Konflikt mit dem Iran. Die Demokraten übernehmen in der kommenden Woche die Mehrheit in beiden Kammern des Kongresses.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein neuer militärischer Konflikt in der Karibik würde geopolitische Risiken erneut in den Vordergrund rücken – ein Faktor, den Finanzmärkte traditionell mit Unsicherheit bepreisen.',
      relatedTopics: ['risiko-und-rendite'],
      relatedSymbols: [],
      sources: [
        {
          label: 'CNBC',
          url: 'https://www.cnbc.com/2026/12/27/lawmakers-recoil-from-potential-war-with-cuba-as-trump-intensifies-threats.html',
        },
      ],
    },
    {
      headline: 'IW-Umfrage: Firmen erwarten mehr Produktion, aber kaum neue Jobs',
      summary: [
        'Das Institut der deutschen Wirtschaft hat 50 Branchenverbände nach ihren Erwartungen für 2027 befragt. Die Hälfte rechnet mit einer höheren Produktion, nur fünf der 50 Verbände erwarten zusätzliche Arbeitsplätze.',
        'Die Umfrage nennt für diese Lücke zwischen Produktions- und Beschäftigungserwartung keinen Grund.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Das Verhältnis von Produktion und Beschäftigung zeigt an, wie sich Wachstum auf den Arbeitsmarkt überträgt – ein zentraler Indikator für die Realwirtschaft.',
      relatedTopics: ['risiko-und-rendite'],
      relatedSymbols: ['dax'],
      sources: [
        {
          label: 'tagesschau.de',
          url: 'https://www.tagesschau.de/wirtschaft/iw-konjunktur-zuversicht-100.html',
        },
      ],
    },
    {
      headline: 'MUFG, SMBC und Mizuho wetten Milliarden auf Indiens Kreditboom',
      summary: [
        'Die japanische MUFG Bank hat für 4,3 Milliarden Dollar 20 Prozent am indischen Finanzierer Shriram Finance übernommen. SMBC, größter Anteilseigner der Yes Bank mit 24,9 Prozent, will diesen Anteil laut Reuters auf 51 Prozent aufstocken.',
        'Die Mizuho-Tochter erwarb zudem 60 Prozent der Investmentbank Avendus für 510 Millionen Dollar. Japan investierte von April bis September mehr als 7 Milliarden Dollar in Indien, bei einem indischen Wirtschaftswachstum von 7,8 bis 7,9 Prozent.',
      ],
      category: 'Geldanlage',
      whyItMatters:
        'Steigende ausländische Investitionen in Indiens Finanzsektor zeigen, wie sich globale Kapitalflüsse zunehmend auf wachstumsstarke Schwellenländer verlagern.',
      relatedTopics: ['aktien-laender-branchen'],
      relatedSymbols: ['nifty-50'],
      sources: [
        {
          label: 'CNBC',
          url: 'https://www.cnbc.com/2026/12/23/japan-bank-india-economy-invest.html',
        },
      ],
    },
    {
      headline: 'Singapur erhebt Anklage gegen Megaspeed wegen Nvidia-Servern',
      summary: [
        'Singapurs Staatsanwaltschaft hat Megaspeed, einen früheren Kunden von Nvidia, wegen mutmaßlich krimineller Erlöse aus 576 umgeleiteten Servern im Wert von 161,84 Millionen Dollar angeklagt. Die Ermittlungen laufen bereits seit Februar 2025.',
        'In den USA wurde am 8. Dezember zudem Anklage gegen den Manager Shuwei Shao erhoben, dem die Umleitung von Servern mit Nvidia-Chips nach China vorgeworfen wird. Megaspeed bestreitet die Vorwürfe.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Der Fall zeigt, wie aufwendig sich US-Exportkontrollen für High-End-Chips in der Praxis überwachen und durchsetzen lassen.',
      relatedTopics: ['aktie'],
      relatedSymbols: ['nvidia'],
      sources: [
        {
          label: 'CNBC',
          url: 'https://www.cnbc.com/2026/12/28/singapore-megaspeed-charges-nvidia-servers.html',
        },
      ],
    },
  ],
  further: [],
}
