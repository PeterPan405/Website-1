import type { DailyEdition } from './types'

/**
 * Ausgabe vom 2027-01-01.
 *
 * Erzeugt von `scripts/nachrichten-erzeugen.ts` auf einem GitHub-Läufer aus
 * den Quellen, die `quellen-sammeln.yml` am selben Morgen abgerufen hat.
 * Quellenlage laut Kopf der Datei: Quellenlage 2027-01-01 00:59 UTC
 */
export const edition: DailyEdition = {
  date: '2027-01-01',
  intro:
    'Spaniens Inflation sinkt überraschend, ein US-Zoll treibt den Kupferpreis, die Wall Street schließt schwach, Bitcoin springt hoch, Öl beendet sein bestes Jahr.',
  top: [
    {
      headline: 'Spaniens Inflation fällt überraschend auf 3,4 Prozent',
      summary: [
        'Die Inflation in Spanien ist im Dezember auf 3,4 Prozent gefallen. Das Statistikamt INE meldete den dritten Rückgang in Folge, nachdem die Teuerung im September noch bei 5,0 Prozent gelegen hatte. Volkswirte hatten nur mit 3,8 Prozent gerechnet, gegenüber dem Vormonat sanken die Preise um 0,3 Prozent.',
      ],
      category: 'Geldpolitik',
      whyItMatters:
        'Finanzmärkte bewerten eine Konjunkturzahl nicht allein, sondern im Vergleich zur vorherigen Erwartung der Volkswirte – deshalb wirkt 3,4 Prozent trotz weiter hoher Inflation wie eine gute Nachricht.',
      relatedTopics: ['inflation', 'notenbanken-geldpolitik'],
      relatedSymbols: ['eur-usd'],
      sources: [
        {
          label:
            'Handelsblatt, Konjunktur: 3,4 Prozent – Spaniens Inflationsrate fällt zum Jahresende unerwartet stark, 30.12.2026, 10:34 Uhr',
          url: 'https://www.handelsblatt.com/finanzen/geldpolitik/konjunktur-spaniens-inflationsrate-faellt-unerwartet-stark/100281050.html',
        },
      ],
    },
    {
      headline: 'Kupferpreis schnellt nach neuer US-Importabgabe hoch',
      summary: [
        'Seit Mitternacht gilt ein Einfuhrzoll von 15 Prozent auf raffiniertes Kupfer in die USA. Der meistgehandelte Kupfer-Kontrakt in New York sprang am Donnerstag um 10 Prozent auf 6,031 Dollar je Pfund, den stärksten Tagesgewinn seit Juli 2025. Die Aktie von Freeport-McMoRan legte 12,5 Prozent zu.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein Einfuhrzoll wird formal an der Grenze fällig – ob er am Ende vom Importeur, vom ausländischen Minenkonzern oder vom Endkunden getragen wird, zeigt sich erst über mehrere Quartale.',
      relatedTopics: ['rohstoffe', 'wie-funktioniert-der-markt'],
      relatedSymbols: ['kupfer'],
      sources: [
        {
          label:
            "CNBC, Copper prices jump the most since July 2025 after Trump's 15% tariff, 31.12.2026",
          url: 'https://www.cnbc.com/2026/12/31/copper-prices-trump-tariff.html',
        },
        {
          label:
            'wallstreet-online, Plus 15 % – Donald Trump sorgt für Preisschock bei Kupfer, 31.12.2026, 08:28 Uhr',
          url: 'https://www.wallstreet-online.de/nachricht/21904722-gold-silber-betroffen-plus-15-donald-trump-sorgt-preisschock-kupfer',
        },
      ],
    },
    {
      headline: 'Wall Street beendet 2026 mit schwächstem Jahresgewinn seit vier Jahren',
      summary: [
        'Die US-Börsen haben das Jahr 2026 mit dem schwächsten Gewinn seit vier Jahren beendet. Der Dow Jones schloss bei 49.520 Punkten, ein Jahresplus von rund 2,3 Prozent. Der S&P 500 legte um 5,9 Prozent auf 7.265 Punkte zu, der Nasdaq Composite um mehr als 5 Prozent. Am letzten Handelstag verloren alle drei Indizes rund 0,9 Prozent.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Dow Jones, S&P 500 und Nasdaq werden unterschiedlich berechnet – ein gemeinsamer Tagesverlust sagt deshalb wenig darüber, wie verschieden sich die drei Indizes übers Jahr entwickeln.',
      relatedTopics: ['wie-funktioniert-der-markt', 'risiko-und-rendite'],
      relatedSymbols: ['dow-jones', 'sp500', 'nasdaq-100'],
      sources: [
        {
          label:
            'Handelsblatt, Dow, S&P 500, Nasdaq: Wall Street beendet 2026 mit Verlusten, 31.12.2026, 21:33 Uhr',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/marktberichte/dow-sp-500-nasdaq-wall-street-beendet-2026-mit-verlusten/100281282.html',
        },
        {
          label:
            'onvista, Aktien New York Schluss: Verluste am letzten Handelstag - Dow 2026 etwas höher, 31.12.2026, 21:13 Uhr, dpa-AFX',
          url: 'https://www.onvista.de/news/2026/12-31-aktien-new-york-schluss-verluste-am-letzten-handelstag-dow-2026-etwas-hoeher-0-10-26598711',
        },
      ],
    },
  ],
  further: [
    {
      headline: 'Bitcoin klettert wieder über 50.000 Dollar',
      summary: [
        'Bitcoin ist über Nacht auf bis zu 51.691 Dollar gestiegen, ein Vierwochenhoch. Am Morgen lag der Kurs an der Börse Bitstamp bei rund 51.200 Dollar. Anfang Dezember war die Kryptowährung nach Warnungen vor Quantencomputern deutlich gefallen. Nach Angaben des Datendiensts Coinglass wurden binnen 24 Stunden Short-Positionen im Wert von 343 Millionen Dollar zwangsweise geschlossen.',
      ],
      category: 'Geldanlage',
      whyItMatters:
        'Ein Kurssprung kann zwei verschiedene Ursachen haben: eine neue Nachricht oder Anleger, die eine Wette gegen den Kurs zwangsweise auflösen müssen. Beides sieht auf dem Chart gleich aus.',
      relatedTopics: ['bitcoin-krypto', 'risiko-und-rendite'],
      relatedSymbols: ['bitcoin'],
      sources: [
        {
          label:
            'Handelsblatt, Krypto: Bitcoin über 50.000 Dollar – Hoffnung auf Quantenschutz, 31.12.2026, 07:47 Uhr',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/devisen-rohstoffe/krypto-bitcoin-ueber-50.000-dollar-hoffnung-auf-quantenschutz/100281236.html',
        },
      ],
    },
    {
      headline: 'Ölpreis schließt bestes Jahr seit 2021 – Trump prüft neue Iran-Angriffe',
      summary: [
        'Brent-Öl hat das Jahr 2026 mit einem Plus von 48 Prozent beendet, dem größten Jahresgewinn seit fünf Jahren. Am Donnerstag stieg der Preis um 7 Prozent auf 90,33 Dollar je Fass, nachdem die „New York Times" berichtet hatte, Präsident Trump erwäge erneut Militärschläge gegen Iran. Die US-Sorte WTI gewann 5,9 Prozent auf 80,87 Dollar, ihr größtes Jahresplus seit 2021.',
      ],
      category: 'Märkte',
      whyItMatters:
        'Ein Ölpreis, der schon auf einen Zeitungsbericht reagiert, preist das Risiko einer Lieferunterbrechung ein – nicht deren tatsächlichen Eintritt. Das unterscheidet eine Risikoprämie von einer realen Angebotsverknappung.',
      relatedTopics: ['rohstoffe', 'risiko-und-rendite'],
      relatedSymbols: ['brent', 'wti'],
      sources: [
        {
          label:
            'CNBC, Oil prices post biggest annual gain in 5 years as Trump weighs renewed Iran strikes, 31.12.2026',
          url: 'https://www.cnbc.com/2026/12/31/oil-price-trump-iran-war-2026.html',
        },
        {
          label:
            'Handelsblatt, Rohstoffe: Weiterhin Krieg im Iran – Was heißt das für Öl und Gas 2027?, 30.12.2026, 14:58 Uhr',
          url: 'https://www.handelsblatt.com/finanzen/maerkte/devisen-rohstoffe/rohstoffe-weiterhin-krieg-im-iran-was-heisst-das-fuer-oel-und-gas-2027/100273678.html',
        },
      ],
    },
  ],
}
