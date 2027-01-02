/**
 * Die Zahlenkarte: Daten, Beschriftung und das gesetzte Bild.
 *
 * Ausführen mit `npm test`. Anlass und Form in `lib/instagram-zahlenkarte.ts`.
 */
import { existsSync, readFileSync } from 'node:fs'

import {
  zahlenkarten,
  aktuelleZahlenkarte,
  LOTTO_CHANCE,
  LOTTO_ZIEHUNGEN_JAHR,
} from '@/data/instagram-zahlenkarten'
import { RECHTSHINWEIS } from '@/lib/instagram-plan'
import {
  ABSENDER,
  akzentfarbe,
  beschriftungZahlenkarte,
  form,
  LOGOFARBEN,
  pruefeZahlenkarte,
  raetselProzent,
  signetOhneMitte,
  zahlenkartePng,
  zahlenkarteSeitePng,
  zahlenkarteSeiten,
  zahlenstrahlKachel,
  ZK_BREITE,
  ZK_HOEHE,
  type Rangkarte,
  type Vergleichskarte,
  type Verlaufkarte,
  type Duellkarte,
  duellProzent,
  verlaufSeitJahresbeginn,
  type Zahlenkarte,
} from '@/lib/instagram-zahlenkarte'
import { wasserfallEnde } from '@/lib/instagram/arten/wasserfall'
import { prozentGenau, tage, wert as wertZyklus } from '@/lib/instagram/arten/zyklus'
import { BITCOIN_WENDEPUNKTE } from '@/data/instagram-reihen-bitcoin'
import { dauer, rueckgang } from '@/lib/instagram/arten/abstuerze'
import { plaetze } from '@/lib/instagram/arten/rangwechsel'
import { BIP_JE_KOPF_KKP_2025 } from '@/data/instagram-reihen-bip-kopf'
import { BITCOIN_TAGE_HERBST } from '@/data/instagram-reihen-bitcoin-tage'
import { wochenkerzen } from '@/lib/instagram/arten/kerzen'
import { balkenliste, wertText } from '@/lib/instagram/arten/balkenliste'
import { muenzen } from '@/lib/instagram/arten/stapel'
import { ZEHN_JAHRE, ZEHN_JAHRE_STURZ } from '@/data/instagram-reihen-zehn-jahre'
import {
  SP500_RUECKSCHLAEGE,
  SP500_SCHWARZE_TAGE,
} from '@/data/instagram-reihen-gold-aktien'
import { dauerText, tageBis } from '@/lib/instagram/arten/erholung'
import { SILBER_WOCHEN } from '@/data/instagram-reihen-silber'
import { NVIDIA_COMEBACK } from '@/data/instagram-reihen-nvidia-comeback'
import {
  ABSTAND_ZUM_HOCH,
  GOLD_2026,
  NASDAQ100_HERBST,
  SP500_HERBST,
} from '@/data/instagram-reihen-korrektur'
import { abstandZumHoch } from '@/lib/instagram/arten/begriff'
import { MARGEN_SEC } from '@/data/instagram-reihen-margen'
import { KGV_GROSSE } from '@/data/instagram-reihen-kgv'
import { GEBURTENZIFFER_2024 } from '@/data/instagram-reihen-geburten'
import { MARKTBREITE } from '@/data/instagram-reihen-marktbreite'
import { BANKEN_KURS_2026, BANKEN_NACH_WERT } from '@/data/instagram-reihen-banken'
import { NASDAQ100_WOCHEN } from '@/data/instagram-reihen-nasdaq-wochen'
import { DAX_MONATE } from '@/data/instagram-reihen-dax-monate'
import { dossier as dossierArt } from '@/lib/instagram/arten/dossier'
import { zoneVon, zonen as zonenArt } from '@/lib/instagram/arten/zonen'
import {
  DAX_BESTE,
  DAX_SCHWAERZESTE,
  DAX_WOCHENTAGE,
} from '@/data/instagram-reihen-dax-wochentage'
import {
  THANKSGIVING_2026_BISHER,
  THANKSGIVING_WOCHEN,
} from '@/data/instagram-reihen-thanksgiving'
import {
  INFLATION_DEUTSCHLAND,
  INFLATION_EURORAUM,
} from '@/data/instagram-reihen-inflation'
import {
  GTA_APPLE,
  GTA_BITCOIN,
  GTA_DAX,
  GTA_NVIDIA,
  GTA_TAKE_TWO,
  GTA_TESLA,
} from '@/data/instagram-reihen-gta'

let failed = 0
/*
  Eine gepostete Karte prüft ihre Zahlen gegen den Bestand von ihrem Tag,
  nicht gegen den von heute. Am 01.11.2026 holte der monatliche Abruf die
  neuen IWF-Zahlen; seitdem passten die Karten vom 15. bis 23.10. nicht
  mehr zum Bestand. Die Tests wurden rot und hielten den nächtlichen Bau an,
  sodass die Nachrichten nicht online gingen. Falsch war an den Karten
  nichts: Sie zeigen den Stand, den ihre Fußzeile nennt.

  Deshalb gilt für eine Karte, deren Tag vorbei ist: Weicht eine Prüfung
  gegen den Bestand ab (`BESTANDSPRUEFUNG`), steht „ALT" da statt „FEHL".
  Alles andere bleibt hart, auch das Bild und die Form. Ein Entwurf (Tag
  heute oder später) wird weiter streng gegen den Bestand geprüft.
*/
const HEUTE = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(
  new Date()
)
const BESTANDSPRUEFUNG =
  /wie im Bestand|Platz \d|Länder mit Wert|Spitzenreiter|Länderschnitt|Schlusslicht|seit Jahresbeginn|höchste Wert für|der niedrigste$/
let stand: string | null = null
function karteVom(datum: string) {
  stand = datum
  return zahlenkarten.find((k) => k.datum === datum)
}

function pruefe(was: string, bedingung: boolean, hinweis = ''): void {
  if (!bedingung && stand && stand < HEUTE && BESTANDSPRUEFUNG.test(was)) {
    console.log(`ALT  ${was} – Karte vom ${stand}, der Bestand ist seither neuer`)
    return
  }
  if (bedingung) console.log(`OK   ${was}`)
  else {
    failed++
    console.log(`FEHL ${was}${hinweis ? `\n     ${hinweis}` : ''}`)
  }
}

for (const k of zahlenkarten)
  pruefe(
    `Karte vom ${k.datum} hält die Form ein`,
    pruefeZahlenkarte(k).length === 0,
    pruefeZahlenkarte(k).join(' | ')
  )
pruefe(
  'jedes Datum höchstens einmal',
  new Set(zahlenkarten.map((k) => k.datum)).size === zahlenkarten.length
)

/*
  Die Prüfung muss beanstanden, was das Muster verfehlt. Vorlage ist die
  jüngste Karte, die eine Pointe braucht – das Rätsel trägt seinen Titel in
  einer Farbe (Betreiber, 09.11.2026).
*/
const gut =
  zahlenkarten.find(
    (k) => k.art !== 'raetsel' && k.art !== 'mythos' && k.art !== 'entweder'
  ) ?? aktuelleZahlenkarte()!
const kaputt: Zahlenkarte = {
  ...gut,
  titel: [{ text: 'Ohne Pointe' }],
  fusszeile: 'Stand: 2025',
  schlagworte: ['a b', 'zwei'],
  text: 'Kein Quellenhinweis',
}
const fehler = pruefeZahlenkarte(kaputt)
for (const teil of [
  'Pointe in der Akzentfarbe',
  'keine Quelle',
  'Quellen',
  'genau fünf',
  'Schlagwort „a b"',
])
  pruefe(
    `beanstandet: ${teil}`,
    fehler.some((f) => f.includes(teil)),
    fehler.join(' | ')
  )

/* Firmenlogos (28.10.2026): Die Datei muss da sein, und nur in Kacheln. */
const kacheln = zahlenkarten.find((k) => k.art === 'rangliste' && k.skala === 'kacheln')
if (kacheln?.art === 'rangliste') {
  const mitLogo = (logo: string) =>
    kacheln.zeilen.map((z, i) => (i === 0 ? { ...z, logo } : z))
  const ohneDatei = pruefeZahlenkarte({
    ...kacheln,
    zeilen: mitLogo('gibt-es-nicht.png'),
  })
  pruefe(
    'beanstandet: ein Logo, dessen Datei fehlt',
    ohneDatei.some((f) => f.includes('fehlt in lib/instagram/logos')),
    ohneDatei.join(' | ')
  )
  const alsBalken = pruefeZahlenkarte({
    ...kacheln,
    skala: 'balken' as const,
    zeilen: mitLogo('lpp.png'),
  })
  pruefe(
    'beanstandet: Logos außerhalb der Kacheln',
    alsBalken.some((f) => f.includes('nur in Kacheln')),
    alsBalken.join(' | ')
  )
} else pruefe('es gibt eine Kachelkarte im Bestand', false)

/* Die Geschichte (28.10.2026): Berkshire A seit 1984, Meilensteine, Foto. */
const geschichte = karteVom('2026-10-28')
if (geschichte?.art === 'geschichte') {
  pruefe(
    'Geschichte 28.10.: 1.490 $ im Dezember 1984, 810.106 $ am 27.10.2026',
    geschichte.punkte[0].wert === 1490 &&
      geschichte.punkte[0].t === '1984-12-01' &&
      geschichte.punkte.at(-1)!.wert === 810106 &&
      geschichte.foto === 'warren-buffett.jpg'
  )
  pruefe(
    'Meilensteine wie in der Quelle: 10.000 $ 1992, 100.000 $ 2006',
    geschichte.marken.some((m) => m.t === '1992-10-16' && m.wert === 10000) &&
      geschichte.marken.some((m) => m.t === '2006-10-23' && m.wert === 100000)
  )
  const nullKurs = pruefeZahlenkarte({
    ...geschichte,
    punkte: geschichte.punkte.map((p, i) => (i === 3 ? { ...p, wert: 0 } : p)),
  })
  pruefe(
    'beanstandet: ein Kurs von null auf der Log-Achse',
    nullKurs.some((f) => f.includes('Log-Achse')),
    nullKurs.join(' | ')
  )
  const ohneFoto = pruefeZahlenkarte({ ...geschichte, foto: 'gibt-es-nicht.jpg' })
  pruefe(
    'beanstandet: fehlende Fotodatei',
    ohneFoto.some((f) => f.includes('fehlt in lib/instagram/fotos')),
    ohneFoto.join(' | ')
  )
} else pruefe('die Karte vom 28.10.2026 ist eine Geschichte', false)

/* Der Steckbrief: Logo da, vier bis sechs Kennzahlen – an einer Testkarte. */
const steckbrief: Zahlenkarte = {
  art: 'steckbrief',
  datum: '2026-10-28',
  titel: [{ text: 'Test:' }, { text: '1 $', gruen: true }],
  erklaerung: 'Eine Testkarte.',
  logo: 'berkshire-hathaway.png',
  fakten: [
    { name: 'A', wert: '1' },
    { name: 'B', wert: '2' },
  ],
  fusszeile: 'Stand: 2026 | Quelle: Test',
  text: 'Test.\nQuellen: Test',
  schlagworte: ['probe', 'saeulen', 'test', 'boerse', 'aktien'],
}
const zuWenig = pruefeZahlenkarte(steckbrief)
pruefe(
  'beanstandet: Steckbrief mit zwei Kennzahlen',
  zuWenig.some((f) => f.includes('vier bis sechs')),
  zuWenig.join(' | ')
)
const ohneLogo = pruefeZahlenkarte({ ...steckbrief, logo: 'gibt-es-nicht.png' })
pruefe(
  'beanstandet: Steckbrief ohne Logodatei',
  ohneLogo.some((f) => f.includes('fehlt in lib/instagram/logos')),
  ohneLogo.join(' | ')
)

/* Die Torte (29.10.2026): Anthropics Zusagen an Big Tech, wie in der Quelle. */
const torte = karteVom('2026-10-29')
if (torte?.art === 'torte') {
  pruefe(
    'Torte 29.10.: Google 114,5, Microsoft 45, Amazon als Rest von 269',
    torte.stuecke[0].name === 'Google' &&
      torte.stuecke[0].wert === 114.5 &&
      torte.stuecke.find((st) => st.name === 'Microsoft')?.wert === 45 &&
      Math.abs(torte.stuecke.reduce((a, st) => a + st.wert, 0) - 269) < 1e-9 &&
      torte.freigabe === '2026-10-29'
  )
  const aufsteigend = pruefeZahlenkarte({
    ...torte,
    stuecke: [...torte.stuecke].reverse(),
  })
  pruefe(
    'beanstandet: Stücke nicht absteigend',
    aufsteigend.some((f) => f.includes('absteigend')),
    aufsteigend.join(' | ')
  )
} else pruefe('die Karte vom 29.10.2026 ist eine Torte', false)

/* Beschriftung: Rechtshinweis mit KI-Hinweis wörtlich, fünf Schlagworte. */
const b = beschriftungZahlenkarte(gut)
pruefe('die Beschriftung trägt den Rechtshinweis wörtlich', b.includes(RECHTSHINWEIS))
pruefe('und den KI-Hinweis', b.includes('mit Unterstützung von KI erstellt'))
pruefe('fünf Schlagworte', (b.match(/#[a-zäöüß0-9]+/g) ?? []).length === 5)

/* Die Rangliste muss beanstanden, was ihre Form verfehlt. */
const rang: Rangkarte = {
  ...(zahlenkarten.find((k) => k.datum === '2026-10-15') as Rangkarte),
  zeilen: [
    { name: 'Klein', wert: 40, land: 'DEU', hervor: true },
    { name: 'Gross', wert: 90, land: 'POL', hervor: true },
    { name: 'Zu viel', wert: 140, land: 'ITA' },
    { name: 'Fremd', wert: 10, land: 'XYZ' },
  ],
}
const rangFehler = pruefeZahlenkarte(rang)
for (const teil of [
  'absteigend',
  'genau eine hervorgehobene',
  '0 bis 100',
  'keine Flagge',
])
  pruefe(
    `Rangliste beanstandet: ${teil}`,
    rangFehler.some((f) => f.includes(teil)),
    rangFehler.join(' | ')
  )
pruefe(
  'Rangliste beanstandet zwölf Zeilen',
  pruefeZahlenkarte({
    ...rang,
    zeilen: Array.from({ length: 12 }, (_, i) => ({
      name: `L${i}`,
      wert: 90 - i,
      land: 'DEU',
      hervor: i === 0,
    })),
  }).some((f) => f.includes('12 Zeilen'))
)

/*
  Die Zahlen der Karte vom 15.10.2026 stammen aus dem Datenbestand der
  Website – und dürfen sich nicht unbemerkt davon lösen. Der EU-Schnitt
  steht nicht in `laender.json`; er kommt aus derselben Eurostat-Antwort,
  die `tests/wohneigentum.test.ts` liest.
*/
const laender: Record<string, { wohneigentumsquote?: { wert: number } }> = JSON.parse(
  readFileSync('data/snapshots/laender.json', 'utf8')
).laender
const eurostat = JSON.parse(
  readFileSync('tests/fixtures/eurostat-ilc_lvho02-2025.json', 'utf8')
)
const wohnen = karteVom('2026-10-15') as Rangkarte
for (const z of wohnen.zeilen) {
  const soll =
    z.land === 'EU27'
      ? eurostat.value[eurostat.dimension.geo.category.index.EU27_2020]
      : laender[z.land]?.wohneigentumsquote?.wert
  pruefe(`${z.name} wie im Bestand (${soll})`, z.wert === soll, `Karte ${z.wert}`)
}
pruefe(
  'Deutschland ist hervorgehoben und das Schlusslicht aller Länder im Bestand',
  wohnen.zeilen.find((z) => z.hervor)?.land === 'DEU' &&
    Object.values(laender).every(
      (l) => !l.wohneigentumsquote || l.wohneigentumsquote.wert >= 47.2
    )
)
pruefe(
  'der Spitzenreiter steht oben',
  wohnen.zeilen[0].wert ===
    Math.max(...Object.values(laender).map((l) => l.wohneigentumsquote?.wert ?? 0))
)

/*
  Das Signet ohne „IMI" – wie im Vorbild. Fünf Flächen im Logo, vier im
  Signet; die vier Figuren bleiben (je eine Farbe, Grau einmal).
*/
const logoSvg = readFileSync('public/logo.svg', 'utf8')
const signet = signetOhneMitte(logoSvg)
const flaechen = (svg: string) => (svg.match(/<path/g) ?? []).length
pruefe('das Logo hat fünf Flächen', flaechen(logoSvg) === 5, String(flaechen(logoSvg)))
pruefe('das Signet vier', flaechen(signet) === 4, String(flaechen(signet)))
for (const farbe of ['#17296F', '#6E6E6E', '#8B2225', '#205437'])
  pruefe(`die Figur in ${farbe} bleibt`, signet.includes(`fill="${farbe}"`))
pruefe(
  'eine fremde letzte Fläche bleibt stehen',
  signetOhneMitte('<svg><path fill="#000" d="M0 0"/></svg>') ===
    '<svg><path fill="#000" d="M0 0"/></svg>'
)

/* Das Bild: PNG im Format 1080 × 1350 – in beiden Formen. */
const vergleich: Vergleichskarte = {
  datum: '2026-10-12',
  titel: [{ text: 'Zwei Balken' }, { text: 'zum Vergleich', gruen: true }],
  links: {
    name: 'Links',
    wert: 47.2,
    anzeige: '47,2 %',
    zusatz: 'im Eigentum',
    flagge: ['#000', '#d00', '#fc0'],
  },
  rechts: { name: 'Rechts', wert: 87.2, anzeige: '87,2 %', zusatz: 'im Eigentum' },
  differenz: { text: '+40,0', zusatz: 'Prozentpunkte' },
  fusszeile: 'Stand: 2025 | Quelle: Beispiel',
  text: 'Beispiel.\nQuellen: Beispiel',
  schlagworte: ['eins', 'zwei', 'drei', 'vier', 'fuenf'],
}
pruefe('die Vergleichskarte hält die Form ein', pruefeZahlenkarte(vergleich).length === 0)
for (const [form, karte] of [
  ['Rangliste', wohnen],
  ['Vergleich', vergleich],
] as const) {
  const png = await zahlenkartePng(karte, readFileSync('public/logo.svg', 'utf8'))
  pruefe(`${form}: das Bild ist ein PNG`, png.subarray(1, 4).toString() === 'PNG')
  pruefe(
    `${form}: im Format ${ZK_BREITE} × ${ZK_HOEHE}`,
    png.readUInt32BE(16) === ZK_BREITE && png.readUInt32BE(20) === ZK_HOEHE,
    `${png.readUInt32BE(16)} × ${png.readUInt32BE(20)}`
  )
}

/* Die Karte vom 16.10.2026 – jede Zahl gegen ihre Quelle im Bestand. */
const inflation = karteVom('2026-10-16') as Vergleichskarte
const nachricht = readFileSync('data/news.ts', 'utf8')
const zahl1 = (w: number) =>
  w.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
pruefe(
  '3,7 % wie in der Meldung vom 14.10.',
  inflation.rechts.wert === 3.7 &&
    nachricht.includes(
      'Die US-Verbraucherpreise sind im September um 3,7 Prozent gestiegen'
    )
)
pruefe(
  '2 % Inflationsziel wie in derselben Meldung',
  inflation.links.wert === 2 &&
    nachricht.includes('Inflationsziel der US-Notenbank von 2 Prozent')
)
const ff = JSON.parse(
  readFileSync('tests/fixtures/forexfactory-2026-10-16.json', 'utf8')
) as { title: string; country: string; forecast: string; previous: string }[]
const cpi = ff.find((e) => e.country === 'USD' && e.title === 'CPI y/y')
pruefe(
  'Prognose 3,6 % und Vormonat 3,4 % wie bei ForexFactory',
  cpi?.forecast === '3.6%' &&
    cpi?.previous === '3.4%' &&
    inflation.text.includes('3,6 %') &&
    inflation.text.includes('3,4 %')
)
pruefe(
  'die Differenz ist gerechnet: +1,7',
  inflation.differenz.text ===
    `+${(inflation.rechts.wert - inflation.links.wert).toFixed(1).replace('.', ',')}`
)

/*
  Die Akzentfarbe wechselt durch die vier Farben des Logos (Betreiber,
  17.10.2026) – dieselben Werte wie in public/logo.svg.
*/
for (const farbe of LOGOFARBEN)
  pruefe(`Akzentfarbe ${farbe} steht so im Logo`, logoSvg.includes(`fill="${farbe}"`))
pruefe(
  'vier Tage, vier Farben: 17.10. grün, 18.10. navy, 19.10. rot, 20.10. anthrazit, 21.10. wieder grün',
  ['2026-10-17', '2026-10-18', '2026-10-19', '2026-10-20', '2026-10-21']
    .map(akzentfarbe)
    .join() === [...LOGOFARBEN, LOGOFARBEN[0]].join()
)

/*
  Die Karte vom 17.10.2026 – Staatsschulden, jede Zeile gegen den
  IWF-Bestand in `laender.json`. Oben und unten stehen die Ränder aller
  Länder mit einem Wert für 2025; ältere (Eritrea, 2019) zählen nicht.
*/
const schulden = karteVom('2026-10-17') as Rangkarte
const quote: Record<string, { schuldenquote?: { wert: number; jahr: number } }> =
  JSON.parse(readFileSync('data/snapshots/laender.json', 'utf8')).laender
const aktuell = Object.entries(quote)
  .filter(([, l]) => l.schuldenquote?.jahr === 2025)
  .map(([land, l]) => ({ land, wert: l.schuldenquote!.wert }))
  .sort((a, b) => b.wert - a.wert)
for (const z of schulden.zeilen.filter((z) => !z.schnitt))
  pruefe(
    `Schulden ${z.name} wie im Bestand (${quote[z.land]?.schuldenquote?.wert})`,
    quote[z.land]?.schuldenquote?.wert === z.wert &&
      quote[z.land]?.schuldenquote?.jahr === 2025
  )
pruefe(
  'oben steht der höchste Wert für 2025',
  schulden.zeilen[0].land === aktuell[0].land
)
pruefe('unten der niedrigste', schulden.zeilen.at(-1)!.land === aktuell.at(-1)!.land)
const platz = aktuell.findIndex((l) => l.land === 'DEU') + 1
pruefe(
  `Deutschland auf Platz ${platz} von ${aktuell.length}, wie im Text`,
  schulden.text.includes(`Platz ${platz} von ${aktuell.length}`) &&
    schulden.fusszeile.includes(`${aktuell.length} Ländern`)
)
pruefe(
  'jede Zahl der Karte steht so im Text',
  schulden.zeilen.every((z) =>
    schulden.text.includes(`${z.wert.toFixed(1).replace('.', ',')} %`)
  )
)
const mittel = aktuell.reduce((summe, l) => summe + l.wert, 0) / aktuell.length
pruefe(
  `der Länderschnitt ist der Mittelwert aller ${aktuell.length} (${mittel.toFixed(2)})`,
  schulden.zeilen.find((z) => z.schnitt)?.wert === Math.round(mittel * 10) / 10
)
pruefe(
  'Frankreichs Anleiherenditen wie in der Meldung vom 12.10.',
  nachricht.includes('Anleihezinsen bleiben hoch: Frankreich unter Druck')
)
pruefe(
  'mit Häuschen beanstandet die Rangliste Werte über 100',
  pruefeZahlenkarte({ ...schulden, skala: 'haeuser' as const }).some((f) =>
    f.includes("skala: 'balken'")
  )
)
const schuldenPng = await zahlenkartePng(
  schulden,
  readFileSync('public/logo.svg', 'utf8')
)
pruefe('Balken: das Bild ist ein PNG', schuldenPng.subarray(1, 4).toString() === 'PNG')

/* Die Karte vom 18.10.2026 – Vermögen, jede Zeile gegen den OECD-Bestand. */
const vermoegen = karteVom('2026-10-18') as Rangkarte
const mv: Record<string, { medianvermoegen?: { wert: number; jahr: number } }> =
  JSON.parse(readFileSync('data/snapshots/laender.json', 'utf8')).laender
const mvAlle = Object.entries(mv)
  .filter(([, l]) => l.medianvermoegen)
  .map(([land, l]) => ({ land, ...l.medianvermoegen! }))
  .sort((a, b) => b.wert - a.wert)
for (const z of vermoegen.zeilen)
  pruefe(
    `Vermögen ${z.name} wie im Bestand (${mv[z.land]?.medianvermoegen?.wert})`,
    mv[z.land]?.medianvermoegen?.wert === z.wert
  )
pruefe(
  'Vermögen: oben der höchste, unten der niedrigste Wert',
  vermoegen.zeilen[0].land === mvAlle[0].land &&
    vermoegen.zeilen.at(-1)!.land === mvAlle.at(-1)!.land
)
const mvPlatz = mvAlle.findIndex((l) => l.land === 'DEU') + 1
pruefe(
  `Vermögen: Deutschland Platz ${mvPlatz} von ${mvAlle.length}, wie im Text`,
  vermoegen.text.includes(`Platz ${mvPlatz}`) &&
    vermoegen.text.includes(`${mvAlle.length} Ländern`)
)
const jahre = vermoegen.zeilen.map((z) => mv[z.land]!.medianvermoegen!.jahr)
pruefe(
  `Vermögen: Stand ${Math.min(...jahre)}–${Math.max(...jahre)} wie in der Fußzeile`,
  vermoegen.fusszeile.includes(`${Math.min(...jahre)}–${Math.max(...jahre)}`)
)
pruefe(
  'Vermögen: jede Zahl der Karte steht so im Text',
  vermoegen.zeilen.every((z) => vermoegen.text.includes(z.wert.toLocaleString('de-DE'))),
  vermoegen.zeilen
    .filter((z) => !vermoegen.text.includes(z.wert.toLocaleString('de-DE')))
    .map((z) => z.name)
    .join()
)
pruefe(
  'Vermögen: 47,2 % Wohneigentum wie im Bestand',
  vermoegen.text.includes('47,2 %') &&
    (mv as Record<string, { wohneigentumsquote?: { wert: number } }>).DEU
      .wohneigentumsquote?.wert === 47.2
)
pruefe(
  'eine andere Einheit nur mit Balken oder Kacheln',
  pruefeZahlenkarte({ ...vermoegen, skala: 'haeuser' as const }).some((f) =>
    f.includes('Einheit')
  )
)
const vermoegenPng = await zahlenkartePng(
  vermoegen,
  readFileSync('public/logo.svg', 'utf8')
)
pruefe('Vermögen: das Bild ist ein PNG', vermoegenPng.subarray(1, 4).toString() === 'PNG')

/* Die Karte vom 19.10.2026 – Dax gegen S&P 500, gegen den Kursbestand. */
{
  const { getQuotes } = await import('@/lib/markets')
  const dax = karteVom('2026-10-19') as Verlaufkarte
  const [qDax, qSp] = await getQuotes(['dax', 'sp500'])
  const runde = (w: number) => `+${(Math.round(w * 10) / 10).toLocaleString('de-DE')} %`
  const endwert = (s: string) => dax.reihen.find((r) => r.symbol === s)!.endwert
  pruefe(
    `Dax seit Jahresbeginn wie im Bestand (${qDax.ytdPercent.toFixed(2)} %)`,
    endwert('dax') === runde(qDax.ytdPercent) || qDax.asOf.slice(0, 10) > dax.bis
  )
  pruefe(
    `S&P 500 seit Jahresbeginn wie im Bestand (${qSp.ytdPercent.toFixed(2)} %)`,
    endwert('sp500') === runde(qSp.ytdPercent) || qSp.asOf.slice(0, 10) > dax.bis
  )
  const linie = await verlaufSeitJahresbeginn('sp500', dax.bis)
  pruefe(
    'die Linie beginnt bei null und endet beim Endwert',
    /*
      Wie die beiden Prüfungen darüber: Ist der Bestand über den Stichtag
      hinaus, fehlt der Tagesreihe mitunter der Stichtag selbst – dann
      endet die Linie früher, und der Endwert ist nicht mehr nachzurechnen.
      Am 20.10.2026 hielt das den Bau dreimal auf.
    */
    linie[0].prozent === 0 &&
      (runde(linie.at(-1)!.prozent) === endwert('sp500') ||
        qSp.asOf.slice(0, 10) > dax.bis),
    `${linie.at(-1)?.t}: ${linie.at(-1)?.prozent}`
  )
  pruefe(
    'jede Zahl der Karte steht im Text',
    ['11,9 %', '4,6 %', '7,3 Prozentpunkte'].every((z) => dax.text.includes(z))
  )
  const daxPng = await zahlenkartePng(dax, readFileSync('public/logo.svg', 'utf8'))
  pruefe('Verlauf: das Bild ist ein PNG', daxPng.subarray(1, 4).toString() === 'PNG')
  pruefe('Akzentfarbe am 19.10. ist Rot', akzentfarbe('2026-10-19') === '#8B2225')
}

/* Die Karte vom 20.10.2026 – Öl schlägt alles, Balken mit Plus und Minus. */
{
  const oel = karteVom('2026-10-20') as Rangkarte
  /* Schlusskurse aus Yahoo Finance, Lauf 39277296882: Jahresschluss 2025 → 16.10.2026. */
  const kurse: Record<string, [number, number]> = {
    'Öl (Brent)': [60.85, 109.86],
    'Nasdaq 100': [25249.85, 29187.55],
    'S&P 500': [6845.5, 7659.44],
    Dax: [24490.41, 25622.61],
    Gold: [4341.1, 4181.1],
    Bitcoin: [87508.83, 81500.8],
    Silber: [70.13, 56.99],
  }
  for (const z of oel.zeilen) {
    const [von, bis] = kurse[z.name]
    const gerechnet = Math.round((bis / von - 1) * 1000) / 10
    pruefe(`${z.name}: ${z.wert} % = gerechnet ${gerechnet} %`, z.wert === gerechnet)
    pruefe(
      `${z.name}: der Wert steht im Text`,
      oel.text.includes(`${zahl1(Math.abs(z.wert))} %`)
    )
  }
  pruefe('die Karte hält die Form ein', pruefeZahlenkarte(oel).length === 0)
  pruefe(
    'Häuschen mit negativen Werten werden abgewiesen',
    pruefeZahlenkarte({ ...oel, skala: 'haeuser' as const }).some((f) =>
      f.includes('negativ')
    )
  )
  pruefe('Anthrazit am 20.10.', akzentfarbe('2026-10-20') === '#6E6E6E')
  const png = await zahlenkartePng(oel, readFileSync('public/logo.svg', 'utf8'))
  pruefe('Öl: das Bild ist ein PNG', png.subarray(1, 4).toString() === 'PNG')
}

/* Die Karte vom 22.10.2026 – die Verlierer 2026, nur Minus. */
{
  const verlierer = karteVom('2026-10-22') as Rangkarte
  /* Yahoo Finance, letzter Schluss 2025 → 20.10.2026. */
  const kurse: Record<string, [number, number]> = {
    Stellantis: [10.89, 4.33],
    HelloFresh: [6.16, 2.94],
    Nike: [63.71, 37.88],
    LVMH: [645.0, 386.75],
    BMW: [93.14, 57.64],
    Volkswagen: [103.55, 69.66],
    Rheinmetall: [1561.0, 1054.0],
    Netflix: [93.76, 68.69],
  }
  for (const z of verlierer.zeilen) {
    const [von, bis] = kurse[z.name]
    const gerechnet = Math.round((bis / von - 1) * 1000) / 10
    pruefe(`${z.name}: ${z.wert} % = gerechnet ${gerechnet} %`, z.wert === gerechnet)
    pruefe(
      `${z.name}: der Wert steht im Text`,
      verlierer.text.includes(`${zahl1(Math.abs(z.wert))} %`)
    )
  }
  pruefe(
    'nur Verlierer',
    verlierer.zeilen.every((z) => z.wert < 0)
  )
  pruefe(
    'die Karte hält die Form ein',
    pruefeZahlenkarte(verlierer).length === 0,
    pruefeZahlenkarte(verlierer).join(' | ')
  )
  pruefe('Navy am 22.10.', akzentfarbe('2026-10-22') === '#17296F')
  const png = await zahlenkartePng(verlierer, readFileSync('public/logo.svg', 'utf8'))
  pruefe('Verlierer: das Bild ist ein PNG', png.subarray(1, 4).toString() === 'PNG')
}

/* Die Karte vom 27.10.2026 – Gewinn pro Sekunde der größten Konzerne je Land. */
{
  const sek = karteVom('2026-10-27') as Rangkarte
  /* Gewinn in Mrd. US-Dollar laut Wikipedia „List of largest companies by revenue", 27.10.2026. */
  const gewinn: Record<string, number> = {
    Alphabet: 132,
    'Saudi Aramco': 106,
    ICBC: 51.4,
    Toyota: 34.2,
    TotalEnergies: 21.3,
    Shell: 19.3,
    Volkswagen: 17.9,
    Samsung: 11.0,
  }
  for (const z of sek.zeilen) {
    const jeSekunde = Math.round((gewinn[z.name] * 1e9) / (365 * 24 * 3600))
    pruefe(`${z.name}: ${z.wert} $/s aus der Quelle (${jeSekunde})`, jeSekunde === z.wert)
  }
  pruefe(
    'die Länder, nach denen der Betreiber fragte, sind dabei',
    ['DEU', 'USA', 'CHN'].every((l) => sek.zeilen.some((z) => z.land === l))
  )
  pruefe(
    'jedes Land nur einmal',
    new Set(sek.zeilen.map((z) => z.land)).size === sek.zeilen.length
  )
  pruefe('Balken', form(sek) === 'balken')
  pruefe(
    'die Karte hält die Form ein',
    pruefeZahlenkarte(sek).length === 0,
    pruefeZahlenkarte(sek).join('; ')
  )
  pruefe(
    'Form nicht wie am Vortag',
    form(sek) !== form(zahlenkarten.find((k) => k.datum === '2026-10-26')!)
  )
  pruefe(
    'Farbe nicht wie am Vortag',
    akzentfarbe('2026-10-27') !== akzentfarbe('2026-10-26')
  )
  pruefe('freigegeben für den 27.10.', sek.freigabe === '2026-10-27')
  pruefe(
    'je Land der gewinnstärkste: in den USA Alphabet',
    sek.zeilen[0].name === 'Alphabet'
  )
  const png = await zahlenkartePng(sek, readFileSync('public/logo.svg', 'utf8'))
  pruefe(
    'Gewinn pro Sekunde: das Bild ist ein PNG',
    png.subarray(1, 4).toString() === 'PNG'
  )
}

/* Die Karte vom 26.10.2026 – Big-Mac-Index, Burger (neue Form). */
{
  const mac = karteVom('2026-10-26') as Rangkarte
  /*
    Aus The Economist, big-mac-full-index.csv, Erhebung 2026-07-01:
    Preis in Landeswährung und Landeswährung je Dollar. Euro je Dollar 0,87439.
  */
  const roh: Record<string, [number, number]> = {
    CHE: [7.3, 0.80735],
    NOR: [78, 9.68565],
    GBR: [5.49, 0.74187],
    EU27: [6.19, 0.87439],
    TUR: [325, 47.0275],
    USA: [6.22, 1],
    CHN: [26.5, 6.7708],
    KOR: [5700, 1485.9],
    JPN: [500, 162.135],
  }
  for (const z of mac.zeilen) {
    const [preis, kurs] = roh[z.land]
    const euro = Math.round((preis / kurs) * 0.87439 * 100) / 100
    pruefe(`${z.name}: ${z.wert} € aus der Erhebung (${euro})`, euro === z.wert)
  }
  pruefe('Burger', form(mac) === 'burger')
  pruefe('freigegeben für den 26.10.', mac.freigabe === '2026-10-26')
  pruefe(
    'die Karte hält die Form ein',
    pruefeZahlenkarte(mac).length === 0,
    pruefeZahlenkarte(mac).join('; ')
  )
  pruefe(
    'Form nicht wie am Vortag mit Karte (24.10.)',
    form(mac) !== form(zahlenkarten.find((k) => k.datum === '2026-10-24')!)
  )
  pruefe(
    'die Erklärung nennt Herkunft und Jahr',
    /Economist.*1986/.test(mac.erklaerung ?? '')
  )
  pruefe(
    'mehr als zehn Burger fällt auf',
    pruefeZahlenkarte({
      ...mac,
      zeilen: [{ ...mac.zeilen[0], wert: 11 }, ...mac.zeilen.slice(1)],
    }).length > 0
  )
  pruefe(
    'eine dreizeilige Überschrift mit Erklärung fällt auf',
    pruefeZahlenkarte({
      ...mac,
      titel: [
        { text: 'Big Mac weltweit:' },
        { text: 'Schweiz am teuersten, Japan günstig', gruen: true },
      ],
    }).length > 0
  )
  const png = await zahlenkartePng(mac, readFileSync('public/logo.svg', 'utf8'))
  pruefe('Big Mac: das Bild ist ein PNG', png.subarray(1, 4).toString() === 'PNG')
}

/* Die Karte vom 24.10.2026 – Erholung nach dem Crash, Zeitleiste (neue Form). */
{
  const crash = karteVom('2026-10-24') as Rangkarte
  pruefe('Zeitleiste', form(crash) === 'zeitleiste')
  pruefe(
    'in der Reihenfolge der Zeit, nicht der Größe',
    crash.zeilen
      .map((z) => Number(z.name.slice(-4)))
      .every((j, i, a) => i === 0 || j > a[i - 1])
  )
  pruefe(
    'jede Zeile nennt den Einbruch',
    crash.zeilen.every((z) => /^Einbruch −\d+ %$/.test(z.zusatz ?? ''))
  )
  pruefe(
    'jede Dauer steht im Text',
    crash.zeilen.every(
      (z) =>
        z.wert === 25 || z.wert === 0.5 || crash.text.includes(`${zahl1(z.wert)} Jahre`)
    )
  )
  pruefe(
    'die Karte hält die Form ein',
    pruefeZahlenkarte(crash).length === 0,
    pruefeZahlenkarte(crash).join('; ')
  )
  pruefe(
    'Form nicht wie am Vortag',
    form(crash) !== form(zahlenkarten.find((k) => k.datum === '2026-10-23')!)
  )
  pruefe(
    'Farbe nicht wie am Vortag',
    akzentfarbe('2026-10-24') !== akzentfarbe('2026-10-23')
  )
  pruefe('freigegeben für den 24.10.', crash.freigabe === '2026-10-24')
  const png = await zahlenkartePng(crash, readFileSync('public/logo.svg', 'utf8'))
  pruefe('Zeitleiste: das Bild ist ein PNG', png.subarray(1, 4).toString() === 'PNG')
}

/* Die Karte vom 23.10.2026 – Arbeitslosigkeit 2025, Kacheln. */
{
  const quote = karteVom('2026-10-23') as Rangkarte
  type Wert = { wert: number; jahr: number }
  const laender: Record<string, { arbeitslosenquote?: Wert }> = JSON.parse(
    readFileSync('data/snapshots/laender.json', 'utf8')
  ).laender
  for (const z of quote.zeilen) {
    const quelle = laender[z.land!]?.arbeitslosenquote
    pruefe(
      `${z.name}: ${z.wert} % wie im Bestand (${quelle?.wert}, ${quelle?.jahr})`,
      quelle?.wert === z.wert && quelle?.jahr === 2025
    )
    pruefe(`${z.name}: der Wert steht im Text`, quote.text.includes(`${zahl1(z.wert)} %`))
  }
  pruefe(
    'nicht nur Europa: mindestens fünf Länder außerhalb',
    quote.zeilen.filter((z) =>
      ['TUR', 'CHN', 'USA', 'IND', 'KOR', 'JPN'].includes(z.land!)
    ).length >= 5
  )
  const alle = Object.values(laender)
    .map((l) => l.arbeitslosenquote)
    .filter((w): w is Wert => w?.jahr === 2025)
    .map((w) => w.wert)
    .sort((a, b) => b - a)
  pruefe(`181 Länder mit Wert für 2025 (${alle.length})`, alle.length === 181)
  pruefe(
    `Deutschland auf Platz 119 (${alle.indexOf(3.7) + 1})`,
    alle.indexOf(3.7) + 1 === 119 && quote.text.includes('Platz 119')
  )
  pruefe('die Karte hält die Form ein', pruefeZahlenkarte(quote).length === 0)
  pruefe('Rot am 23.10.', akzentfarbe('2026-10-23') === '#8B2225')
  pruefe(
    'Form nicht wie am Vortag',
    form(quote) !== form(zahlenkarten.find((k) => k.datum === '2026-10-22')!)
  )
  const png = await zahlenkartePng(quote, readFileSync('public/logo.svg', 'utf8'))
  pruefe(
    'Arbeitslosigkeit: das Bild ist ein PNG',
    png.subarray(1, 4).toString() === 'PNG'
  )
}

/* Die Karte vom 21.10.2026 – Inflation 2025, Kacheln. */
{
  const inflation = karteVom('2026-10-21') as Rangkarte
  type Wert = { wert: number; jahr: number }
  const laender: Record<string, { inflation?: Wert }> = JSON.parse(
    readFileSync('data/snapshots/laender.json', 'utf8')
  ).laender
  for (const z of inflation.zeilen) {
    const quelle = laender[z.land!]?.inflation
    pruefe(
      `${z.name}: ${z.wert} % wie im Bestand (${quelle?.wert}, ${quelle?.jahr})`,
      quelle?.wert === z.wert && quelle?.jahr === 2025
    )
    pruefe(
      `${z.name}: der Wert steht im Text`,
      inflation.text.includes(`${zahl1(z.wert)} %`)
    )
  }
  const alle = Object.values(laender)
    .map((l) => l.inflation)
    .filter((w): w is Wert => w?.jahr === 2025)
    .map((w) => w.wert)
    .sort((a, b) => b - a)
  pruefe(`164 Länder mit Wert für 2025 (${alle.length})`, alle.length === 164)
  pruefe(
    `Deutschland auf Platz 102 (${alle.indexOf(2.2) + 1})`,
    alle.indexOf(2.2) + 1 === 102 && inflation.text.includes('Platz 102')
  )
  pruefe(
    'Bundesbank-Zitat steht so in der Ausgabe vom 20.10.',
    readFileSync('data/editions/2026-10-20.ts', 'utf8').includes(
      '„merklich erhöht“ – und zwar bis weit in das Jahr 2027'
    )
  )
  pruefe('die Karte hält die Form ein', pruefeZahlenkarte(inflation).length === 0)
  pruefe('Grün am 21.10.', akzentfarbe('2026-10-21') === '#205437')
  const png = await zahlenkartePng(inflation, readFileSync('public/logo.svg', 'utf8'))
  pruefe('Inflation: das Bild ist ein PNG', png.subarray(1, 4).toString() === 'PNG')
}

/* Die Form Duell – gezeigt an der verworfenen Karte vom 20.10. (SMI gegen Nasdaq 100). */
{
  const duell: Duellkarte = {
    art: 'duell',
    datum: '2026-10-20',
    titel: [
      { text: 'SMI schlägt Nasdaq' },
      { text: 'um 9,9 Prozentpunkte', gruen: true },
    ],
    unterzeile: 'Wochenbilanz vom 12. bis 16. Oktober 2026:',
    links: {
      name: 'SMI',
      zusatz: 'Schweizer Leitindex',
      land: 'CHE',
      punkte: [
        { t: '2026-10-09', wert: 13787.4 },
        { t: '2026-10-14', wert: 14129.93 },
        { t: '2026-10-16', wert: 14391.31 },
      ],
    },
    rechts: {
      name: 'Nasdaq 100',
      zusatz: 'US-Technologieindex',
      land: 'USA',
      punkte: [
        { t: '2026-10-09', wert: 30883.15 },
        { t: '2026-10-14', wert: 29950.82 },
        { t: '2026-10-16', wert: 29187.55 },
      ],
    },
    fusszeile: 'Stand: Schlusskurse 09.10.–16.10.2026 | Quelle: Yahoo Finance',
    text: 'Probe.',
    schlagworte: ['probe'],
  }
  pruefe('Duell: SMI +4,38 %', duellProzent(duell.links).toFixed(2) === '4.38')
  pruefe('Duell: Nasdaq 100 −5,49 %', duellProzent(duell.rechts).toFixed(2) === '-5.49')
  const png = await zahlenkartePng(duell, readFileSync('public/logo.svg', 'utf8'))
  pruefe('Duell: das Bild ist ein PNG', png.subarray(1, 4).toString() === 'PNG')
}

/* 30.10.2026: Erdgas-Schere – die Zahlen der Karte aus den Kursreihen. */
{
  const gas = karteVom('2026-10-30')
  pruefe('Gas: Karte für den 30.10. ist ein Duell', gas?.art === 'duell')
  if (gas?.art === 'duell') {
    pruefe('Gas: TTF +247,3 %', duellProzent(gas.links).toFixed(1) === '247.3')
    pruefe('Gas: Henry Hub −22,1 %', duellProzent(gas.rechts).toFixed(1) === '-22.1')
    pruefe('Gas: freigegeben für den 30.10.', gas.freigabe === '2026-10-30')
    pruefe('Gas: letzter Kurs vom 28.10.', gas.links.punkte.at(-1)?.t === '2026-10-28')
  }
}

/* 30.10.2026: „The caption was too long" – die Prüfung muss das vorher sehen. */
{
  const gas = karteVom('2026-10-30')!
  const lang = { ...gas, text: gas.text + ' Zusatz.'.repeat(30) }
  pruefe(
    'Beschriftung über der Grenze wird beanstandet',
    pruefeZahlenkarte(lang).some((f) => f.includes('Beschriftung hat'))
  )
}

/* 31.10.2026: Halloween-Effekt, Dax 1990–2026 (Yahoo, abgerufen 30.10.). */
{
  const karte = karteVom('2026-10-31')
  pruefe('Halloween: Karte für den 31.10. ist eine Kurvenkarte', karte?.art === 'kurven')
  if (karte?.art === 'kurven') {
    const [winter, sommer] = karte.linien
    const euro = (v: number) => `${v.toLocaleString('de-DE')} €`
    pruefe(
      'Halloween: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    pruefe(
      'Halloween: beide Linien beginnen bei 100 €',
      winter.punkte[0] === 100 && sommer.punkte[0] === 100
    )
    pruefe('Halloween: 442 Monatsstände, 12/1989–09/2026', winter.punkte.length === 442)
    pruefe(
      'Halloween: Endstände = letzter Punkt der Reihe',
      winter.ende === euro(winter.punkte.at(-1)!) &&
        sommer.ende === euro(sommer.punkte.at(-1)!),
      `${winter.ende}/${winter.punkte.at(-1)}, ${sommer.ende}/${sommer.punkte.at(-1)}`
    )
    pruefe(
      'Halloween: Beschreibung nennt dieselben Endstände und Mittel',
      karte.text.includes(winter.ende) &&
        karte.text.includes(sommer.ende) &&
        karte.kennzahlen.every((z) => karte.text.includes(z.wert.replace('+', '')))
    )
    pruefe(
      'Halloween: Achse 2000 liegt auf Dezember 1999',
      karte.achse.find((a) => a.text === '2000')?.bei === 120
    )
    pruefe('Halloween: freigegeben für den 31.10.', karte.freigabe === '2026-10-31')
    const png = await zahlenkartePng(karte, readFileSync('public/logo.svg', 'utf8'))
    pruefe('Halloween: das Bild ist ein PNG', png.subarray(1, 4).toString() === 'PNG')
  }
}

/* Eine Kurvenkarte mit ungleichen Linien wird beanstandet. */
{
  const karte = karteVom('2026-10-31')
  if (karte?.art === 'kurven') {
    const kaputt = {
      ...karte,
      linien: [karte.linien[0], { ...karte.linien[1], punkte: [100, 90] }],
    }
    pruefe(
      'Kurvenkarte: ungleich lange Linien werden beanstandet',
      pruefeZahlenkarte(kaputt).some((f) => f.includes('gleich viele'))
    )
  }
}

/* 01.11.2026: US-Zwischenwahlen, Sitze der Präsidentenpartei (Wikipedia, 30.10.). */
{
  const karte = karteVom('2026-11-01')
  pruefe('Zwischenwahl: Karte für den 01.11. sind Säulen', karte?.art === 'saeulen')
  if (karte?.art === 'saeulen') {
    /* Alle 20 Wahlen seit 1946 – im Bild stehen nur die letzten zehn. */
    const alle = [
      -54, -28, -18, -48, -4, -47, -12, -48, -15, -26, -5, -8, -54, 4, 8, -32, -63, -13,
      -41, -9,
    ]
    pruefe(
      'Zwischenwahl: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    pruefe(
      'Zwischenwahl: die Säulen sind die letzten zehn der Reihe',
      karte.saeulen.map((z) => z.wert).join() === alle.slice(-10).join()
    )
    pruefe(
      'Zwischenwahl: „18 von 20" = Verluste in der Reihe',
      karte.helden[0].wert === `${alle.filter((v) => v < 0).length} von ${alle.length}`
    )
    const mittel = alle.reduce((a, b) => a + b, 0) / alle.length
    pruefe(
      'Zwischenwahl: „−26 Sitze im Schnitt" = gerundetes Mittel',
      karte.helden[0].pille?.wert === `−${Math.round(-mittel)}`,
      mittel.toFixed(2)
    )
    pruefe(
      'Zwischenwahl: Beschreibung nennt dieselben Zahlen',
      ['18 von 20', 'im Schnitt 26', '63 Sitzen', '(+4)', '(+8)'].every((z) =>
        karte.text.includes(z)
      )
    )
    pruefe(
      'Zwischenwahl: die Liste in der Beschreibung = die Säulen',
      karte.saeulen.every(
        (z) =>
          karte.text.includes(`${z.text} – `) &&
          karte.text.includes(`: ${z.wert > 0 ? '+' : '−'}${Math.abs(z.wert)}\n`)
      )
    )
    pruefe('Zwischenwahl: freigegeben für den 01.11.', karte.freigabe === '2026-11-01')
  }
}

/* 02.11.2026: Krieg und Ölpreis (Weltbank, Pink Sheet, Rohöl-Mittel). */
{
  const karte = karteVom('2026-11-02')
  pruefe('Öl: Karte für den 02.11. sind waagerechte Balken', karte?.art === 'balken')
  if (karte?.art === 'balken') {
    pruefe(
      'Öl: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    pruefe('Öl: Form anders als am Vortag', form(karte) !== form(karteVom('2026-11-01')!))
    /* Monat davor → teuerster (Krieg) bzw. billigster (Krise) Monat danach, $ je Fass. */
    const paare: [number, number][] = [
      [2.7, 13.0],
      [14.5, 40.8],
      [26.5, 9.6],
      [17.2, 34.5],
      [114.6, 41.3],
      [53.3, 21.0],
      [83.9, 116.8],
      [63.7, 103.9],
    ]
    paare.forEach(([vor, hoch], i) => {
      const prozent = (hoch / vor - 1) * 100
      pruefe(
        `Öl: ${karte.balken[i].marke} ${Math.round(prozent)} %`,
        Math.abs(karte.balken[i].wert - prozent) < 0.05
      )
      pruefe(
        `Öl: ${karte.balken[i].marke} steht so in der Beschreibung`,
        karte.text.includes(
          `${prozent > 0 ? '+' : '−'}${Math.abs(Math.round(prozent))} %`
        )
      )
    })
    pruefe(
      'Öl: Heldenzahl ist der Iran-Balken',
      karte.helden[0].wert === `+${Math.round(karte.balken[7].wert)} %`
    )
  }
}

/* 20.11.2026 (vom 19.11. verschoben, dort GTA): Der Euro gegen fünf Währungen (Yahoo Finance, eingefroren in tests/daten/). */
{
  const dossier = karteVom('2026-11-20')
  pruefe('Euro: Karte für den 20.11. ist ein Dossier', dossier?.art === 'dossier')
  const karte = dossier?.art === 'dossier' ? dossier.teile[0] : undefined
  const chart = dossier?.art === 'dossier' ? dossier.teile[1] : undefined
  const korb = dossier?.art === 'dossier' ? dossier.teile[2] : undefined
  pruefe(
    'Euro: Seite 1 Kurszettel, Seite 2 EXY, Seite 3 Korb (Betreiber 18.11.)',
    karte?.art === 'kurszettel' &&
      chart?.art === 'linie' &&
      korb?.art === 'kuchen' &&
      zahlenkarteSeiten(dossier!) === 3
  )
  if (
    dossier?.art === 'dossier' &&
    karte?.art === 'kurszettel' &&
    chart?.art === 'linie' &&
    korb?.art === 'kuchen'
  ) {
    pruefe(
      'Euro: keine Beanstandung',
      pruefeZahlenkarte(dossier).length === 0,
      pruefeZahlenkarte(dossier).join(' | ')
    )
    pruefe(
      'Euro: Form anders als am Vortag',
      form(dossier) === 'kurszettel' && form(karteVom('2026-11-18')!) === 'linie'
    )
    const roh = JSON.parse(readFileSync('tests/daten/kurse-euro-2026-11-17.json', 'utf8'))
      .instruments as Record<string, { points: { d: string; c: number }[] }>
    const symbol: Record<string, string> = {
      'Chinesischer Yuan': 'eur-cny',
      'US-Dollar': 'eur-usd',
      'Japanischer Yen': 'eur-jpy',
      'Britisches Pfund': 'eur-gbp',
      'Schweizer Franken': 'eur-chf',
    }
    const komma = (v: number, n: number) => v.toFixed(n).replace('.', ',')
    for (const z of karte.zeilen) {
      const p = roh[symbol[z.name]].points
      const ende = p.at(-1)!
      const start = p.filter((x) => x.d < '2026-01-01').at(-1)!
      const v = Math.round((ende.c / start.c - 1) * 1000) / 10
      pruefe(
        `Euro: ${z.name} ${v} % seit Jahresbeginn`,
        ende.d === '2026-11-17' && v === z.aenderung
      )
      pruefe(
        `Euro: ${z.name} Kurs ${z.kurs} wie im Bestand`,
        z.kurs.startsWith(komma(ende.c, z.name === 'Japanischer Yen' ? 2 : 4))
      )
      pruefe(
        `Euro: ${z.name} Anfang und Ende stehen im Text`,
        dossier.text.includes(
          `${komma(start.c, z.name === 'Japanischer Yen' ? 2 : 4)} → ${komma(ende.c, z.name === 'Japanischer Yen' ? 2 : 4)}`
        )
      )
      const jahr = p.filter((x) => x.d >= '2026-01-01')
      const tief = jahr.reduce((a, b) => (b.c < a.c ? b : a))
      if (z.zusatz.startsWith('Jahrestief')) {
        pruefe(`Euro: ${z.name} am 17.11. auf dem Jahrestief`, tief.d === ende.d)
        const vorher = p
          .slice(0, -1)
          .filter((x) => x.c <= ende.c)
          .at(-1)!
        const monate = [
          'Januar',
          'Februar',
          'März',
          'April',
          'Mai',
          'Juni',
          'Juli',
          'August',
          'September',
          'Oktober',
          'November',
          'Dezember',
        ]
        const wann = `${monate[Number(vorher.d.slice(5, 7)) - 1]} ${vorher.d.slice(0, 4)}`
        pruefe(`Euro: ${z.name} so tief zuletzt ${wann}`, z.zusatz.endsWith(wann))
      } else {
        pruefe(
          `Euro: ${z.name} Tief des Jahres ${tief.c}`,
          tief.c === 0.9008 &&
            tief.d.slice(5, 7) === '03' &&
            z.zusatz.includes('0,9008 im März')
        )
      }
    }
    /* EXY nach der ICE-Formel, aus den eingefrorenen Kursen nachgerechnet. */
    const tag = (k: string) => new Map(roh[k].points.map((p) => [p.d, p.c]))
    const [usd, gbp, jpy, chf, sek] = [
      'eur-usd',
      'eur-gbp',
      'eur-jpy',
      'eur-chf',
      'eur-sek',
    ].map(tag)
    const exy = (d: string) =>
      34.38805726 *
      usd.get(d)! ** 0.3155 *
      gbp.get(d)! ** 0.3056 *
      jpy.get(d)! ** 0.1891 *
      chf.get(d)! ** 0.1113 *
      sek.get(d)! ** 0.0785
    const tage = [...usd.keys()].filter(
      (d) => d >= '2025-12-31' && [gbp, jpy, chf, sek].every((m) => m.has(d))
    )
    pruefe(
      'Euro: EXY-Reihe Tag für Tag nach der ICE-Formel',
      chart.reihe.length === tage.length &&
        chart.reihe.every(
          ([d, v], i) => d === tage[i] && v === Math.round(exy(d) * 100) / 100
        )
    )
    pruefe(
      'Euro: EXY-Punkte Hoch 16.04. und 17.11., Marke Jahresbeginn 111,29',
      chart.punkte?.map((p) => p.d).join() === '2026-04-16,2026-11-17' &&
        chart.marken?.[0].wert === chart.reihe[0][1] &&
        chart.reihe[0][1] === 111.29 &&
        Math.max(...chart.reihe.map(([, v]) => v)) === 111.55
    )
    pruefe(
      'Euro: EXY −4,3 % und Krone +2,8 % stehen so im Text',
      Math.round((chart.reihe.at(-1)![1] / chart.reihe[0][1] - 1) * 1000) / 10 === -4.3 &&
        Math.round((sek.get('2026-11-17')! / sek.get('2025-12-31')! - 1) * 1000) / 10 ===
          2.8 &&
        dossier.text.includes('111,29 → 106,54 (−4,3 %)') &&
        dossier.text.includes('(+2,8 %)')
    )
    pruefe(
      'Euro: ein Wert unter dem Achsenbeginn wird beanstandet',
      pruefeZahlenkarte({ ...chart, achseAb: 110 }).some((f) =>
        f.includes('Achsenbeginn')
      )
    )
    pruefe(
      'Euro: ein Korb in falscher Reihenfolge wird beanstandet',
      pruefeZahlenkarte({ ...korb, stuecke: [...korb.stuecke].reverse() }).some((f) =>
        f.includes('absteigend')
      )
    )
    const gewichte = [31.55, 30.56, 18.91, 11.13, 7.85]
    pruefe(
      'Euro: Korb wie in der Formel, zusammen 100 %',
      korb.stuecke.every(
        (t, i) =>
          t.wert === gewichte[i] &&
          t.anzeige === `${gewichte[i].toFixed(2).replace('.', ',')} %`
      ) && gewichte.reduce((a, b) => a + b, 0).toFixed(2) === '100.00'
    )
    pruefe(
      'Euro: Prüfstein 28.07.2011 – Formel 108,90 gegen ICE 108,88',
      Math.abs(
        34.38805726 *
          1.4331985712051392 ** 0.3155 *
          0.8757299780845642 ** 0.3056 *
          111.44100189208984 ** 0.1891 *
          1.1485600471496582 ** 0.1113 *
          9.05620002746582 ** 0.0785 -
          108.88
      ) < 0.05
    )
    pruefe(
      'Euro: Text unter 2.150 Zeichen samt Rechtshinweis',
      dossier.text.length + RECHTSHINWEIS.length + 2 < 2150
    )
    for (const f of [
      'flagge-china.png',
      'flagge-usa.png',
      'flagge-japan.png',
      'flagge-grossbritannien.png',
      'flagge-schweiz.png',
    ])
      pruefe(
        `Euro: ${f} liegt bei den Logos`,
        karte.zeilen.some((z) => z.logo === f)
      )
    /* Die Prüfung muss einen falschen Wert finden. */
    pruefe(
      'Euro: ein falsches Vorzeichen wird gefunden',
      (() => {
        const p = roh['eur-usd'].points
        const v =
          Math.round(
            (p.at(-1)!.c / p.filter((x) => x.d < '2026-01-01').at(-1)!.c - 1) * 1000
          ) / 10
        return v !== 6.5
      })()
    )
  }
}

/* 19.11.2026: Von GTA V zu GTA VI (Yahoo Finance, Bitstamp; data/instagram-reihen-gta.ts). */
{
  const dossier = karteVom('2026-11-19')
  pruefe(
    'GTA: Karte für den 19.11. ist ein Dossier aus sieben Seiten',
    dossier?.art === 'dossier' && zahlenkarteSeiten(dossier) === 7
  )
  if (dossier?.art === 'dossier') {
    pruefe(
      'GTA: keine Beanstandung',
      pruefeZahlenkarte(dossier).length === 0,
      pruefeZahlenkarte(dossier).join(' | ')
    )
    pruefe(
      'GTA: Form anders als am Vortag',
      form(dossier) === 'deckblatt' && form(karteVom('2026-11-18')!) === 'linie'
    )
    const [ueber, ...linien] = dossier.teile
    const reihen: Record<string, readonly (readonly [string, number])[]> = {
      Bitcoin: GTA_BITCOIN,
      Nvidia: GTA_NVIDIA,
      Tesla: GTA_TESLA,
      Apple: GTA_APPLE,
      'Take-Two': GTA_TAKE_TWO,
      DAX: GTA_DAX,
    }
    /* Schlusskurse am 17.09.2013, dem Erscheinungstag von GTA V (Yahoo, Bitstamp). */
    const start: Record<string, number> = {
      Bitcoin: 126.92,
      Nvidia: 0.3965,
      Tesla: 11.082,
      Apple: 16.2614,
      'Take-Two': 17,
      DAX: 8596.95,
    }
    for (const [name, r] of Object.entries(reihen)) {
      pruefe(
        `GTA: ${name} beginnt am 17.09.2013 mit ${start[name]}`,
        r[0][0] === '2013-09-17' && r[0][1] === start[name]
      )
      pruefe(
        `GTA: ${name} aufsteigend, ein Wert je Tag`,
        r.every((x, i) => i === 0 || x[0] > r[i - 1][0])
      )
    }
    pruefe(
      'GTA: erste Seite – GTA-VI-Logo groß auf Weiß, ohne Foto (vom Betreiber gewählt, 18.11.)',
      ueber.art === 'deckblatt' &&
        ueber.foto === undefined &&
        ueber.fotoLogo === 'gta6.png' &&
        /* Betreiber 19.11.: „auf der ersten das mit der Entwicklung unten nicht vorwegnehmen“ */
        !ueber.liste?.length
    )
    for (const [name, r] of Object.entries(reihen)) {
      const betrag = `${Math.round((1000 * r.at(-1)![1]) / r[0][1]).toLocaleString('de-DE')} ${name === 'DAX' ? '€' : '$'}`
      pruefe(
        `GTA: aus 1.000 wurden bei ${name} ${betrag} – so in der Beschriftung`,
        dossier.text.includes(`${name} ${betrag}`)
      )
    }
    pruefe(
      'GTA: freigegeben für den 19.11. (Betreiber 18.11.: „passt“)',
      dossier.freigabe === '2026-11-19'
    )
    if (ueber.art === 'deckblatt') {
      for (const e of ueber.liste ?? []) {
        const r = reihen[e.name]
        const wert = Math.round((1000 * r.at(-1)![1]) / r[0][1])
        pruefe(
          `GTA: aus 1.000 wurden bei ${e.name} ${wert}`,
          e.anzeige.replace(/\D/g, '') === String(wert)
        )
        pruefe(
          `GTA: ${e.name} ${e.anzeige} steht so im Text`,
          dossier.text.includes(`${e.name} ${e.anzeige}`)
        )
      }
      pruefe(
        'GTA: GTA-VI-Logo mit Nachweis',
        dossier.text.includes('Gta 6 logo') &&
          ueber.fusszeile.includes('Rockstar Games, gemeinfrei')
      )
    }
    for (const l of linien) {
      if (l.art !== 'linie') continue
      const name = l.titel[0].text.replace(':', '')
      const r = reihen[name]
      pruefe(`GTA: ${name} zeigt seine eigene Reihe`, l.reihe === r)
      pruefe(
        `GTA: ${name} Punkte am 17.09.2013 und am letzten Tag`,
        l.punkte?.[0].d === '2013-09-17' && l.punkte?.[1].d === r.at(-1)![0]
      )
      pruefe(
        `GTA: ${name} Faktor steht im Text`,
        dossier.text.includes(`${name}: `) &&
          dossier.text.includes(
            `(×${(r.at(-1)![1] / r[0][1]).toFixed(1).replace('.', ',')})`
          )
      )
      const pct = (r.at(-1)![1] / r[0][1] - 1) * 100
      const w = name === 'DAX' ? '€' : '$'
      const aus = Math.round((1000 * r.at(-1)![1]) / r[0][1]).toLocaleString('de-DE')
      pruefe(
        `GTA: ${name} unten +${pct.toFixed(1)} % und 1.000 ${w} → ${aus} ${w}`,
        l.satz ===
          `+${pct.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} % seit GTA V – aus 1.000 ${w} wurden ${aus} ${w}.`
      )
      pruefe(
        `GTA: ${name} Logo liegt bereit`,
        !!l.logo && existsSync(`lib/instagram/logos/${l.logo}`)
      )
    }
    pruefe(
      'GTA: Text unter 2.150 Zeichen samt Rechtshinweis',
      dossier.text.length + RECHTSHINWEIS.length + 2 < 2150
    )
    pruefe(
      'GTA: Logos mit Nachweis in der Beschriftung',
      dossier.text.includes('Wikimedia Commons, gemeinfrei')
    )
    pruefe(
      'GTA: eine fremde Reihe wird gefunden',
      (() => {
        const r = reihen.Nvidia
        return (
          Math.round((1000 * r.at(-1)![1]) / r[0][1]) !==
          Math.round((1000 * GTA_TESLA.at(-1)![1]) / GTA_TESLA[0][1])
        )
      })()
    )
  }
}

/* 18.11.2026: Silber-Dossier (Yahoo SI=F, Silver Institute). */
{
  const karte = karteVom('2026-11-18')
  pruefe('Silber: Karte für den 18.11. ist ein Dossier', karte?.art === 'dossier')
  if (karte?.art === 'dossier') {
    pruefe(
      'Silber: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    pruefe(
      'Silber: Form anders als am Vortag',
      form(karte) !== form(karteVom('2026-11-17')!)
    )
    pruefe(
      'Silber: vier Seiten, ohne Durchschnitte',
      zahlenkarteSeiten(karte) === 4 && !karte.teile.some((t) => t.art === 'kurszettel')
    )
    const reihe = new Map(SILBER_WOCHEN.map(([d, v]) => [d, v]))
    const [l, ab] = karte.teile
    const pr = karte.teile.at(-1)!
    if (l.art === 'linie') {
      pruefe(
        'Silber: Hoch 2011 = 48,584 $ am 29.04.2011, heute 47,62 $ darunter',
        reihe.get('2011-04-29') === 48.584 &&
          l.marken![0].wert === 48.584 &&
          SILBER_WOCHEN.at(-1)![0] === '2026-11-17' &&
          SILBER_WOCHEN.at(-1)![1] === 47.62 &&
          47.62 < 48.584 &&
          karte.text.includes('47,62 $') &&
          karte.text.includes('48,58 $')
      )
      pruefe(
        'Silber: 115,08 $ ist der höchste Wert der Reihe',
        Math.max(...SILBER_WOCHEN.map(([, v]) => v)) === 115.08 &&
          reihe.get('2026-01-26') === 115.08
      )
    }
    const tage = JSON.parse(
      readFileSync('data/instagram/silber-gold-tage.json', 'utf8')
    ) as {
      silber: [string, number][]
      gold: [string, number][]
    }
    const silberTag = new Map(tage.silber)
    if (ab.art === 'abstuerze') {
      const de = (v: number) => v.toFixed(1).replace('.', ',').replace('-', '−')
      for (const z of ab.zeilen) {
        if (z.mindestens) {
          /* 1980: Wikipedia „Silver Thursday“ (nach SEC 1982): über 50 $ im Januar, 10,80 $ am 27.03.1980. */
          pruefe(
            `Silber: 1980 mind. ${de(rueckgang(z))} % (über 50 $ → 10,80 $) im Text`,
            z.hoch[1] === 50 &&
              z.tief[0] === '1980-03-27' &&
              z.tief[1] === 10.8 &&
              karte.text.includes(`mind. ${de(rueckgang(z))} %`)
          )
          continue
        }
        const zwischen = tage.silber
          .filter(([d]) => d >= z.hoch[0] && d <= z.tief[0])
          .map(([, v]) => v)
        pruefe(
          `Silber: Absturz ${z.name} ${de(rueckgang(z))} % in ${dauer(z)} Tagen – Hoch und Tief aus den Tageskursen, im Text`,
          silberTag.get(z.hoch[0]) === z.hoch[1] &&
            silberTag.get(z.tief[0]) === z.tief[1] &&
            Math.max(...zwischen) === z.hoch[1] &&
            Math.min(...zwischen) === z.tief[1] &&
            karte.text.includes(`${de(rueckgang(z))} %`) &&
            karte.text.includes(`${dauer(z).toLocaleString('de-DE')} Tagen`) ===
              !z.laufend
        )
      }
      const z11 = ab.zeilen.find((z) => z.name === '2011–2015')!
      const beispiel = Math.round(115.08 * (z11.tief[1] / z11.hoch[1]) * 100) / 100
      pruefe(
        'Silber: Rechenbeispiel 32,37 $ (wie 2011–2015)',
        beispiel === 32.37 &&
          ab.satz!.includes('32,37 $') &&
          karte.text.includes('32,37 $')
      )
    }
    const er = karte.teile.find((t) => t.art === 'erholung')
    if (er?.art === 'erholung') {
      const altesHoch: Record<string, number> = {
        '1980': 50,
        '2008': 20.685,
        '2011–2015': 48.584,
        '2020': 18.868,
      }
      for (const z of er.zeilen) {
        const schwelle = altesHoch[z.name]
        const ersterDarueber = tage.silber.find(([d, v]) => d > z.tief && v > schwelle)
        pruefe(
          `Silber: ${z.name} zurück über ${schwelle} $ am ${z.zurueck} (${dauerText(tageBis(z))}), im Text`,
          ersterDarueber?.[0] === z.zurueck &&
            karte.text.includes(`nach ${dauerText(tageBis(z))}`)
        )
      }
    }
    const kz = karte.teile.find((t) => t.art === 'kurszettel')
    if (kz?.art === 'kurszettel') {
      const heute = tage.silber.at(-1)!
      const ab: Record<string, string> = {
        'Ø seit 2000': '2000-01-01',
        'Ø 10 Jahre': '2016-11-17',
        'Ø 5 Jahre': '2021-11-17',
        'Ø 2026': '2026-01-01',
      }
      for (const z of kz.zeilen) {
        const v = tage.silber.filter(([d]) => d >= ab[z.name]).map(([, x]) => x)
        const schnitt = Math.round((v.reduce((s, x) => s + x, 0) / v.length) * 100) / 100
        const abstand = Math.round((heute[1] / schnitt - 1) * 1000) / 10
        pruefe(
          `Silber: ${z.name} ${schnitt} $, heute ${abstand} %`,
          z.kurs === `${schnitt.toFixed(2).replace('.', ',')} $` &&
            z.aenderung === abstand
        )
      }
      const gold = new Map(tage.gold)
      const paare = tage.silber.filter(([d]) => gold.has(d))
      const mittel = paare.reduce((s, [d, v]) => s + gold.get(d)! / v, 0) / paare.length
      const jetzt = gold.get(heute[0])! / heute[1]
      pruefe(
        `Silber: Gold-Silber-Verhältnis ${jetzt.toFixed(1)}, Schnitt ${mittel.toFixed(1)}`,
        kz.satz!.includes(jetzt.toFixed(1).replace('.', ',')) &&
          kz.satz!.includes(mittel.toFixed(1).replace('.', ',')) &&
          karte.text.includes(jetzt.toFixed(1).replace('.', ','))
      )
    }
    if (pr.art === 'punktraster') {
      for (const gesamt of [1125, 1130, 1134.9]) {
        const a = Math.round((657.4 / gesamt) * 100)
        const b = Math.round((217.7 / gesamt) * 100)
        pruefe(
          `Silber: Nachfrage bei ${gesamt} Mio. Unzen ${a} / ${b} / ${100 - a - b}`,
          a === pr.teile[0].punkte &&
            b === pr.teile[1].punkte &&
            100 - a - b === pr.teile[2].punkte
        )
      }
    }
    pruefe(
      'Silber: Teilkarte mit falschem Tag wird beanstandet',
      pruefeZahlenkarte({
        ...karte,
        teile: [
          { ...l, punkte: [{ d: '2026-11-18', text: 'x' }] } as typeof l,
          ...karte.teile.slice(1),
        ],
      }).some((x) => x.includes('nicht in der Reihe'))
    )
  }
}

/* 17.11.2026: Bitcoin-Zyklus (instagram-reihen-bitcoin.ts, Yahoo Finance). */
{
  const karte = karteVom('2026-11-17')
  pruefe('Zyklus: Karte für den 17.11. ist ein Zyklus', karte?.art === 'zyklus')
  if (karte?.art === 'zyklus') {
    pruefe(
      'Zyklus: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    pruefe(
      'Zyklus: Form anders als am Vortag',
      form(karte) !== form(karteVom('2026-11-16')!)
    )
    pruefe('Zyklus: drei Seiten', zahlenkarteSeiten(karte) === 3)
    {
      const w = BITCOIN_WENDEPUNKTE
      const soll = [
        [w.boden2015, w.hoch2017, w.boden2018],
        [w.boden2018, w.hoch2021, w.boden2022],
        [w.boden2022, w.hoch2025, w.heute],
      ] as const
      for (const [i, [b, h, e]] of soll.entries()) {
        const z = karte.laengen![i]
        pruefe(
          `Zyklus Längen ${z.name}: ${z.bulle} / ${z.baer} Tage`,
          z.bulle === tage(b[0], h[0]) && z.baer === tage(h[0], e[0])
        )
      }
      pruefe(
        'Zyklus Längen: Tief nach 267 Tagen (Blockchain.com), im Text',
        tage(w.hoch2025[0], w.tief2026[0]) === 267 &&
          karte.text.includes('nach 267 Tagen')
      )
      const tausend = (v: number) => v.toLocaleString('de-DE')
      for (const z of karte.laengen!)
        pruefe(
          `Zyklus Längen ${z.name}: Text nennt ${tausend(z.bulle)} und ${z.baer} Tage`,
          karte.text.includes(`${tausend(z.bulle)} Tage`) &&
            karte.text.includes(`${z.baer} Tage`)
        )
      pruefe(
        'Zyklus Längen: Satz „1.050 bis 1.067 … 364 bis 378“ stimmt',
        Math.min(...karte.laengen!.map((z) => z.bulle)) === 1050 &&
          Math.max(...karte.laengen!.map((z) => z.bulle)) === 1067 &&
          Math.min(...karte.laengen!.slice(0, 2).map((z) => z.baer)) === 364 &&
          Math.max(...karte.laengen!.slice(0, 2).map((z) => z.baer)) === 378 &&
          karte.laengenSatz!.includes('1.050 bis 1.067') &&
          karte.laengenSatz!.includes('364 bis 378')
      )
      const kurseSoll = [
        [w.boden2015, w.hoch2017, w.boden2018],
        [w.boden2018, w.hoch2021, w.boden2022],
        [w.boden2022, w.hoch2025, w.tief2026],
      ] as const
      for (const [i, [b, h, e]] of kurseSoll.entries()) {
        const z = karte.kurse![i]
        const auf = prozentGenau(z.boden, z.hoch)
        const ab = prozentGenau(z.hoch, z.ende)
        pruefe(
          `Zyklus Kurse ${z.name}: ${auf}, ${ab} – aus den Wendepunkten und im Text`,
          z.boden === b[1] &&
            z.hoch === h[1] &&
            z.ende === e[1] &&
            karte.text.includes(auf) &&
            karte.text.includes(ab.replace(' %', '')) &&
            karte.text.includes(`${tausend(Math.round(z.hoch))} $`)
        )
      }
      pruefe(
        'Zyklus Kurse: „jeder Anstieg kleiner, jeder Absturz auch“',
        karte.kurse!.every(
          (z, i, l) =>
            i === 0 ||
            (z.hoch / z.boden < l[i - 1].hoch / l[i - 1].boden &&
              z.ende / z.hoch > l[i - 1].ende / l[i - 1].hoch)
        )
      )
    }
    pruefe(
      'Zyklus: Hoch 124.753 $ in der Yahoo-Reihe, letzter Kurs vom 16.11.2026',
      wertZyklus(karte, '2025-10-06') === 124753 &&
        karte.reihe[karte.reihe.length - 1][0] === '2026-11-16'
    )
    pruefe(
      'Zyklus: fehlender Stichtag wird beanstandet',
      pruefeZahlenkarte({
        ...karte,
        zyklen: [{ ...karte.zyklen[0], hoch: '2017-12-17' }, ...karte.zyklen.slice(1)],
      }).some((t) => t.includes('nicht in der Reihe'))
    )
    pruefe(
      'Zyklus: laufender Zyklus in der Mitte wird beanstandet',
      pruefeZahlenkarte({
        ...karte,
        zyklen: [{ ...karte.zyklen[0], boden: undefined }, ...karte.zyklen.slice(1)],
      }).some((t) => t.includes('Nur der letzte'))
    )
  }
}

/* 16.11.2026: Länderkarte Arbeitslosigkeit (laender.json, Weltbank 2025). */
{
  const karte = karteVom('2026-11-16')
  pruefe(
    'Arbeitslos: Karte für den 16.11. ist eine Länderkarte',
    karte?.art === 'laenderkarte'
  )
  if (karte?.art === 'laenderkarte') {
    pruefe(
      'Arbeitslos: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    pruefe(
      'Arbeitslos: Form anders als am Vortag',
      form(karte) !== form(karteVom('2026-11-15')!)
    )
    const laender = JSON.parse(
      readFileSync('data/snapshots/laender.json', 'utf8')
    ).laender
    for (const [iso, v] of Object.entries(karte.werte))
      pruefe(
        `Arbeitslos: ${iso} ${v} %`,
        laender[iso].arbeitslosenquote.wert === v &&
          laender[iso].arbeitslosenquote.jahr === 2025
      )
    const reihe = Object.entries(karte.werte).sort((a, b) => b[1] - a[1])
    pruefe(
      'Arbeitslos: „Spanien, Finnland vorn“',
      reihe[0][0] === 'ESP' && reihe[1][0] === 'FIN'
    )
    const zahl = (v: number) =>
      `${String(v).replace('.', ',')}${Number.isInteger(v) ? ',0' : ''} %`
    for (const [iso] of [...reihe.slice(0, 6), ...reihe.slice(-6)])
      pruefe(
        `Arbeitslos: Text nennt ${iso} mit ${zahl(karte.werte[iso])}`,
        karte.text.includes(zahl(karte.werte[iso]))
      )
    const rangDE = [...reihe].reverse().findIndex(([i]) => i === 'DEU')
    pruefe('Arbeitslos: Deutschland im unteren Drittel', rangDE < reihe.length / 3)
  }
}

/* 15.11.2026: Zahlenstrahl Chip-Aktien (markets.json). */
{
  const karte = karteVom('2026-11-15')
  pruefe(
    'Chips: Karte für den 15.11. ist ein Zahlenstrahl',
    karte?.art === 'zahlenstrahl'
  )
  if (karte?.art === 'zahlenstrahl') {
    pruefe(
      'Chips: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    pruefe(
      'Chips: Form anders als am Vortag',
      form(karte) !== form(karteVom('2026-11-14')!)
    )
    const roh = JSON.parse(
      readFileSync('tests/daten/kurse-muster-2026-11-13.json', 'utf8')
    ).instruments
    const symbol: Record<string, string> = {
      Nvidia: 'nvidia',
      Infineon: 'infineon',
      Dell: 'dell',
      'SK Hynix': 'sk-hynix',
      AMD: 'amd',
      Micron: 'micron',
    }
    for (const pt of karte.punkte) {
      const p: { d: string; c: number }[] = roh[symbol[pt.name]].points
      const basis = p.filter((x) => x.d < '2026-01-01').at(-1)!.c
      /* Stand der Karte: 13.11.2026 – nicht der jüngste Kurs im Bestand. */
      const ende = p.filter((x) => x.d >= '2026-01-01' && x.d <= '2026-11-13').at(-1)!.c
      const v = Math.round((ende / basis - 1) * 1000) / 10
      pruefe(
        `Chips: ${pt.name} ${pt.anzeige} nachgerechnet und im Text`,
        pt.wert === v && karte.text.includes(pt.anzeige.replace(' %', ' %'))
      )
    }
    for (let nr = 1; nr <= karte.kacheln; nr++) {
      const png = await zahlenkarteSeitePng(
        karte,
        readFileSync('public/logo.svg', 'utf8'),
        nr
      )
      pruefe(`Chips: Kachel ${nr} ist ein PNG`, png.subarray(1, 4).toString() === 'PNG')
    }
  }
}

/* 14.11.2026: Rätsel „Welches Metall ist das?“ (Yahoo Finance, markets.json, 2026). */
{
  const karte = karteVom('2026-11-14')
  pruefe('Metalle: Karte für den 14.11. ist ein Rätsel', karte?.art === 'raetsel')
  if (karte?.art === 'raetsel') {
    pruefe(
      'Metalle: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    pruefe(
      'Metalle: Form anders als am Vortag',
      form(karte) !== form(karteVom('2026-11-13')!)
    )
    const erwartet: [string, number, number][] = [
      ['Silber', 115.08, 48.65],
      ['Platin', 2852.4, 1492.2],
      ['Gold', 5318.4, 3887.6],
    ]
    for (const [i, [name, hoch, ende]] of erwartet.entries()) {
      const q = karte.fragen[i]
      const vomHoch = Math.round((ende / hoch - 1) * 1000) / 10
      const zahl = (v: number) =>
        Math.abs(v).toLocaleString('de-DE', {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        })
      pruefe(
        `Metalle: ${name} – Hoch ${hoch}, Ende ${ende}, ${vomHoch} % in Kurve, Satz und Text`,
        q.name === name &&
          Math.max(...q.punkte) === hoch &&
          q.punkte.at(-1) === ende &&
          q.satz.includes(zahl(vomHoch)) &&
          karte.text.includes(`(${vomHoch < 0 ? '−' : ''}${zahl(vomHoch)} %)`)
      )
    }
    const logo = readFileSync('public/logo.svg', 'utf8')
    for (const nr of [1, 2, 6]) {
      const png = await zahlenkarteSeitePng(karte, logo, nr)
      pruefe(`Metalle: Kachel ${nr} ist ein PNG`, png.subarray(1, 4).toString() === 'PNG')
    }
  }
}

/* 14.11.2026 (gebaut am 13.11.): Rheinmetall seit Ende 2021 – Chartkarte, Zahlen an den Punkten (Yahoo Finance, RHM.DE). */
{
  const karte = karteVom('2026-11-13')
  pruefe('Rheinmetall: Karte für den 13.11. ist ein Chart', karte?.art === 'chart')
  if (karte?.art === 'chart') {
    pruefe(
      'Rheinmetall: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    const p = karte.punkte
    const m = karte.marken.map((x) => p[x.bei])
    pruefe(
      'Rheinmetall: Punkte = Schluss Ende 2021 und Hoch',
      m.join() === [83.06, 1988.5].join(),
      m.join()
    )
    /* Die Jahresschlüsse liegen an den Grenzen der Abschnitte – daraus die Prozente an der Achse. */
    const grenzen = [0, 52, 104, 156, 208, p.length - 1].map((i) => p[i])
    pruefe(
      'Rheinmetall: Jahresschlüsse in der Linie',
      grenzen.join() === [83.06, 186.05, 287, 614.6, 1561, 765.5].join(),
      grenzen.join()
    )
    const prozente = grenzen
      .slice(1)
      .map((s, i) => Math.round((s / grenzen[i] - 1) * 100))
      .map((v) => `${v > 0 ? '+' : '−'}${Math.abs(v)} %`)
    pruefe(
      'Rheinmetall: Jahresprozente an der Achse aus der Linie gerechnet',
      karte.achse.map((x) => x.zusatz).join() === prozente.join(),
      prozente.join()
    )
    pruefe(
      'Rheinmetall: Hoch 1.988,50 € ist das Maximum der Linie',
      Math.max(...p) === 1988.5
    )
    pruefe(
      'Rheinmetall: letzter Punkt 765,50 €',
      p.at(-1) === 765.5 &&
        karte.ende.zahl === '765,50 €' &&
        karte.ende.anlass === '−61,5 % vom Hoch'
    )
    pruefe(
      'Rheinmetall: freigegeben für den 13.11., mit gemeinfreiem Logo',
      karte.freigabe === '2026-11-13' &&
        karte.logo === 'rheinmetall.png' &&
        karte.text.includes('Logo: Rheinmetall AG, gemeinfrei')
    )
    pruefe(
      'Rheinmetall: Form anders als am Vortag',
      form(karte) !== form(karteVom('2026-11-12')!)
    )
    const schluss = [83.06, 186.05, 287.0, 614.6, 1561.0, 765.5]
    const jahre = schluss.slice(1).map((s, i) => Math.round((s / schluss[i] - 1) * 100))
    for (const [i, j] of ['2022', '2023', '2024', '2025', '2026'].entries())
      pruefe(
        `Rheinmetall: ${j} mit ${jahre[i]} % im Text`,
        karte.text.includes(`${j}: ${jahre[i] > 0 ? '+' : '−'}${Math.abs(jahre[i])} %`)
      )
    pruefe(
      'Rheinmetall: −61,5 % vom Hoch',
      Math.round((765.5 / 1988.5 - 1) * 1000) / 10 === -61.5
    )
    pruefe(
      'Rheinmetall: 8,7-Fache seit 88,02 €',
      Math.round((765.5 / 88.02) * 10) / 10 === 8.7 && karte.text.includes('8,7-Fache')
    )
    const png = await zahlenkartePng(karte, readFileSync('public/logo.svg', 'utf8'))
    pruefe('Rheinmetall: Bild ist ein PNG', png.subarray(1, 4).toString() === 'PNG')
  }
}

/* 12.11.2026: DAX-Rekordtage 2026 – Kurve mit einem Punkt je Rekordschluss (Yahoo Finance, ^GDAXI). */
{
  const karte = karteVom('2026-11-12')
  pruefe('Rekordtage: Karte für den 12.11. ist eine Kurve', karte?.art === 'kurven')
  if (karte?.art === 'kurven') {
    pruefe(
      'Rekordtage: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    pruefe(
      'Rekordtage: Form anders als am Vortag',
      form(karte) !== form(karteVom('2026-11-11')!)
    )
    const p = karte.linien[0].punkte
    /* Jeder Punkt liegt über allem davor – und über dem Rekord aus 2025 (24.611,25). */
    const rekorde: number[] = []
    let hoch = 24611.25
    p.forEach((v, i) => {
      if (v > hoch) {
        hoch = v
        rekorde.push(i)
      }
    })
    pruefe(
      'Rekordtage: die Punkte sind genau die Rekordschlüsse der Reihe',
      rekorde.join() === (karte.marken ?? []).join(),
      `${rekorde.join()} gegen ${(karte.marken ?? []).join()}`
    )
    pruefe(
      'Rekordtage: 18 Punkte, wie in Titel und Kennzahl',
      rekorde.length === 18 && karte.kennzahlen[0].wert === '18'
    )
    pruefe(
      'Rekordtage: letzter Punkt 26.662,77 am 11.11.',
      p.at(-1) === 26662.77 && rekorde.at(-1) === p.length - 1
    )
    pruefe(
      'Rekordtage: +8,7 % seit 02.01. wie im Text',
      Math.round((p.at(-1)! / p[0] - 1) * 1000) / 10 === 8.7 &&
        karte.text.includes('8,7 %')
    )
    pruefe(
      'Rekordtage: Tief 22.300,75 wie im Text',
      Math.min(...p) === 22300.75 && karte.text.includes('22.300,75')
    )
    const png = await zahlenkartePng(karte, readFileSync('public/logo.svg', 'utf8'))
    pruefe('Rekordtage: Bild ist ein PNG', png.subarray(1, 4).toString() === 'PNG')
  }
}
{
  const k = karteVom('2026-11-12')
  if (k?.art === 'kurven')
    pruefe(
      'Kurve: eine Marke außerhalb der Linie wird beanstandet',
      pruefeZahlenkarte({ ...k, marken: [k.linien[0].punkte.length] }).some((f) =>
        f.includes('außerhalb')
      )
    )
}

/* 11.11.2026: Entweder-oder – drei Duelle seit November 2021 (Yahoo Finance, markets.json). */
{
  const karte = karteVom('2026-11-11')
  pruefe('Entweder: Karte für den 11.11. ist Entweder-oder', karte?.art === 'entweder')
  if (karte?.art === 'entweder') {
    pruefe(
      'Entweder: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    pruefe('Entweder: zwei Kacheln je Duell', zahlenkarteSeiten(karte) === 6)
    pruefe(
      'Entweder: Form anders als am Vortag',
      form(karte) !== form(karteVom('2026-11-10')!)
    )
    const prozent = (p: readonly number[]) =>
      Math.round((p[p.length - 1] / p[0] - 1) * 100)
    const erwartet: [string, number, string, number][] = [
      ['Gold', 119, 'Bitcoin', 17],
      ['Tesla', 1, 'DAX', 61],
      ['Apple', 132, 'Microsoft', 60],
    ]
    for (const [i, [a, pa, b, pb]] of erwartet.entries()) {
      const q = karte.fragen[i]
      pruefe(
        `Entweder: ${a} ${pa} %, ${b} ${pb} %`,
        q.a.name === a &&
          q.b.name === b &&
          prozent(q.a.punkte) === pa &&
          prozent(q.b.punkte) === pb
      )
      pruefe(
        `Entweder: ${a} und ${b} mit denselben Zahlen im Text`,
        karte.text.includes(`${a}: +${pa} %`) && karte.text.includes(`${b}: +${pb} %`)
      )
    }
    const gold = karte.fragen[0]
    pruefe(
      'Entweder: 1.000 $ in Gold rund 2.190 $, in Bitcoin rund 1.170 $',
      Math.round((1000 * gold.a.punkte.at(-1)!) / gold.a.punkte[0] / 10) * 10 === 2190 &&
        Math.round((1000 * gold.b.punkte.at(-1)!) / gold.b.punkte[0] / 10) * 10 === 1170
    )
    pruefe(
      'Entweder: ein Unentschieden wird beanstandet',
      pruefeZahlenkarte({
        ...karte,
        fragen: [
          { ...gold, b: { ...gold.b, punkte: gold.a.punkte } },
          ...karte.fragen.slice(1),
        ],
      }).some((f) => f.includes('unentschieden'))
    )
    const logo = readFileSync('public/logo.svg', 'utf8')
    for (const nr of [1, 2, 6]) {
      const png = await zahlenkarteSeitePng(karte, logo, nr)
      pruefe(
        `Entweder: Kachel ${nr} ist ein PNG`,
        png.subarray(1, 4).toString() === 'PNG'
      )
    }
  }
}

/* 10.11.2026: Mythos oder Fakt – DAX seit 1987 (Yahoo Finance ^GDAXI, Tages- und Monatskurse). */
{
  const karte = karteVom('2026-11-10')
  pruefe('Mythos: Karte für den 10.11. ist Mythos oder Fakt', karte?.art === 'mythos')
  if (karte?.art === 'mythos') {
    pruefe(
      'Mythos: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    pruefe('Mythos: zwei Kacheln je Behauptung', zahlenkarteSeiten(karte) === 6)
    pruefe(
      'Mythos: Form anders als am Vortag',
      form(karte) !== form(karteVom('2026-11-09')!)
    )
    const [montag, freitag, september] = karte.fragen
    pruefe(
      'Mythos: Montag ist der beste Wochentag (sonst wäre es kein Mythos)',
      montag.saeulen.every((s) => s.wert <= montag.saeulen[0].wert) && !montag.fakt
    )
    pruefe(
      'Mythos: Freitag, der 13., über dem Schnitt aller Tage',
      freitag.saeulen[0].wert > freitag.saeulen[1].wert && !freitag.fakt
    )
    pruefe(
      'Mythos: fast viermal so stark (0,166 / 0,043)',
      Math.round(freitag.saeulen[0].wert / freitag.saeulen[1].wert) === 4
    )
    const sep = september.saeulen.find((s) => s.name === 'Sep')!
    pruefe(
      'Mythos: September ist der schwächste Monat – Fakt',
      september.fakt &&
        september.saeulen.every((s) => s.wert >= sep.wert) &&
        sep.hervor === true
    )
    pruefe('Mythos: zwölf Monate', september.saeulen.length === 12)
    pruefe(
      'Mythos: Zahlen im Text wie in den Säulen',
      karte.text.includes('Montag +0,070 %') &&
        karte.text.includes('0,166 %') &&
        karte.text.includes('0,043 %') &&
        karte.text.includes('−2,1 %')
    )
    pruefe(
      'Mythos: Titel in einer Farbe',
      karte.titel.every((t) => !t.gruen && !t.richtung)
    )
    pruefe(
      'Mythos: zwei Hervorhebungen werden beanstandet',
      pruefeZahlenkarte({
        ...karte,
        fragen: [
          { ...montag, saeulen: montag.saeulen.map((s) => ({ ...s, hervor: true })) },
          ...karte.fragen.slice(1),
        ],
      }).some((f) => f.includes('genau eine Säule'))
    )
    const logo = readFileSync('public/logo.svg', 'utf8')
    for (const nr of [1, 2, 6]) {
      const png = await zahlenkarteSeitePng(karte, logo, nr)
      pruefe(`Mythos: Kachel ${nr} ist ein PNG`, png.subarray(1, 4).toString() === 'PNG')
    }
  }
}

/* 09.11.2026: Börsenrätsel – drei Kurven ohne Namen, Yahoo Finance, Stand 05.11.2026. */
{
  const karte = karteVom('2026-11-09')
  pruefe('Rätsel: Karte für den 09.11. ist ein Rätsel', karte?.art === 'raetsel')
  if (karte?.art === 'raetsel') {
    pruefe(
      'Rätsel: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    pruefe('Rätsel: zwei Kacheln je Rätsel', zahlenkarteSeiten(karte) === 6)
    pruefe(
      'Rätsel: Form anders als am Vortag',
      form(karte) !== form(karteVom('2026-11-08')!)
    )
    /* Aus data/snapshots/markets.json gerechnet, ganze Prozent. */
    const erwartet: [string, number][] = [
      ['Commerzbank', 469],
      ['Nike', -77],
      ['Rolls-Royce', 774],
    ]
    for (const [name, prozent] of erwartet) {
      const q = karte.fragen.find((x) => x.name === name)
      pruefe(
        `Rätsel: ${name} ${prozent} %`,
        q !== undefined && Math.round(raetselProzent(q.punkte)) === prozent
      )
      pruefe(
        `Rätsel: ${name} steht mit derselben Zahl in der Beschreibung`,
        karte.text.includes(`${name}: ${prozent < 0 ? '−' : '+'}${Math.abs(prozent)} %`)
      )
    }
    const rr = karte.fragen.find((x) => x.name === 'Rolls-Royce')!
    pruefe(
      'Rätsel: Rolls-Royce vom Tief das 18-Fache',
      Math.round(rr.punkte.at(-1)! / Math.min(...rr.punkte)) === 18
    )
    pruefe(
      'Rätsel: ein Tipp, der die Lösung nennt, wird beanstandet',
      pruefeZahlenkarte({
        ...karte,
        fragen: [
          { ...karte.fragen[0], tipp: 'Die Commerzbank.' },
          ...karte.fragen.slice(1),
        ],
      }).some((f) => f.includes('verrät'))
    )
    pruefe(
      'Rätsel: Titel in einer Farbe, ohne Pointe – keine Beanstandung (Betreiber: „in einer Farbe“)',
      karte.titel.every((t) => !t.gruen && !t.richtung) &&
        !pruefeZahlenkarte(karte).some((f) => f.includes('Pointe'))
    )
    pruefe(
      'Rätsel: ein einzelnes Rätsel wird beanstandet',
      pruefeZahlenkarte({ ...karte, fragen: karte.fragen.slice(0, 1) }).some((f) =>
        f.includes('zwei bis vier')
      )
    )
    const logo = readFileSync('public/logo.svg', 'utf8')
    for (const nr of [1, 2, 6]) {
      const png = await zahlenkarteSeitePng(karte, logo, nr)
      pruefe(`Rätsel: Kachel ${nr} ist ein PNG`, png.subarray(1, 4).toString() === 'PNG')
    }
  }
}

/* 08.11.2026: Zahlenstrahl – die größten Börsengänge (Wikipedia, Largest IPOs by amount raised). */
{
  const karte = karteVom('2026-11-08')
  pruefe(
    'Börsengänge: Karte für den 08.11. ist ein Zahlenstrahl',
    karte?.art === 'zahlenstrahl'
  )
  if (karte?.art === 'zahlenstrahl') {
    pruefe(
      'Börsengänge: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    pruefe('Börsengänge: vier Kacheln, je zwei Punkte', zahlenkarteSeiten(karte) === 4)
    pruefe(
      'Börsengänge: Form anders als am Vortag',
      form(karte) !== form(karteVom('2026-11-07')!)
    )
    /* Wikipedia, „Largest IPOs by amount raised" und „Arm Holdings", Mrd. $. */
    const erwartet: [string, number][] = [
      ['Visa', 19.7],
      ['Facebook', 16.01],
      ['Alibaba', 25],
      ['Saudi Aramco', 29.4],
      ['SpaceX', 85.7],
    ]
    pruefe(
      'Börsengänge: nur Börsengänge, keine Vergleichsgrößen (Betreiber: „keine BIPs")',
      karte.punkte.every((x) => !x.vergleich) &&
        karte.punkte.length === 6 &&
        karte.punkte.at(-1)?.offen === true
    )
    pruefe(
      'Börsengänge: nach Jahr geordnet (Betreiber: „nicht nach Volumen … nach Zeit")',
      karte.punkte.map((x) => x.name).join(',') ===
        'Visa,Facebook,Alibaba,Saudi Aramco,SpaceX,Anthropic'
    )
    for (const [name, wert] of erwartet) {
      const p = karte.punkte.find((x) => x.name === name)
      pruefe(`Börsengänge: ${name} ${wert}`, p?.wert === wert)
      pruefe(
        `Börsengänge: ${name} steht so in der Beschreibung oder ist eine Vergleichsgröße`,
        p?.vergleich === true ||
          karte.text.includes(
            `${wert.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} Mrd. $`
          )
      )
    }
    pruefe(
      'Börsengänge: eine leere Kachel wird beanstandet',
      pruefeZahlenkarte({
        ...karte,
        gleichmaessig: false,
        start: 0,
        punkte: karte.punkte.filter((x) => x.wert < 40),
      }).some((f) => f.includes('keine leere Kachel'))
    )
    /* Karussell-Regel 5 (INSTAGRAM.md, 09.11.): Absender ab Kachel 2, wo kein Logo steht. */
    const texte = (k: unknown): string[] => {
      if (typeof k === 'string') return [k]
      if (!k || typeof k !== 'object') return []
      const kinder = (k as { props?: { children?: unknown } }).props?.children
      return Array.isArray(kinder) ? kinder.flatMap(texte) : texte(kinder)
    }
    for (let nr = 2; nr <= karte.kacheln; nr++) {
      const t = texte(zahlenstrahlKachel(karte, '', nr))
      pruefe(
        `Börsengänge: Kachel ${nr} trägt ${ABSENDER} und den Zähler`,
        t.includes(ABSENDER) && t.includes(`${nr} / ${karte.kacheln}`)
      )
    }
    pruefe(
      'Börsengänge: das Deckblatt trägt keinen Absender (dort steht das Logo)',
      !texte(zahlenstrahlKachel(karte, '', 1)).includes(ABSENDER)
    )
    pruefe(
      'Börsengänge: SpaceX fast dreimal Aramco',
      Math.round((85.7 / 29.4) * 10) / 10 === 2.9
    )
    pruefe(
      'Börsengänge: maßstäblich muss aufsteigend sein',
      pruefeZahlenkarte({ ...karte, gleichmaessig: false, start: 0 }).some((f) =>
        f.includes('aufsteigend')
      )
    )
    pruefe(
      'Börsengänge: ein Punkt zu viel wird beanstandet (immer zwei je Kachel)',
      pruefeZahlenkarte({ ...karte, punkte: [...karte.punkte, karte.punkte[0]] }).some(
        (f) => f.includes('je Kachel genau zwei')
      )
    )
    pruefe(
      'Börsengänge: drei Kacheln werden beanstandet',
      pruefeZahlenkarte({ ...karte, kacheln: 3 }).some((f) => f.includes('vier bis acht'))
    )
    const logo = readFileSync('public/logo.svg', 'utf8')
    for (const nr of [1, 4]) {
      const png = await zahlenkarteSeitePng(karte, logo, nr)
      pruefe(
        `Börsengänge: Kachel ${nr} ist ein PNG`,
        png.subarray(1, 4).toString() === 'PNG'
      )
    }
  }
}

/* 07.11.2026: Krieg im Supermarkt (Weltbank, Pink Sheet, Januar gegen Oktober 2026). */
{
  const karte = karteVom('2026-11-07')
  pruefe('Supermarkt: Karte für den 07.11. sind Säulen', karte?.art === 'saeulen')
  if (karte?.art === 'saeulen') {
    pruefe(
      'Supermarkt: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    pruefe(
      'Supermarkt: drei Heldenzahlen – Welt, Euroraum, Deutschland',
      karte.helden.map((h) => `${h.name} ${h.wert}`).join(' | ') ===
        'Welt +5,9 % | Euroraum +1,6 % | Deutschland +0,4 %'
    )
    /* FAO Food Price Index, nominal: 10/2026 133,92 gegen 10/2025 126,42. */
    pruefe(
      'Supermarkt: FAO +5,9 %',
      Math.round((133.917 / 126.423 - 1) * 1000) / 10 === 5.9
    )
    pruefe(
      'Supermarkt: jede Heldenzahl steht in der Beschreibung',
      karte.helden.every((h) => karte.text.includes(`${h.name}: ${h.wert}`))
    )
    pruefe(
      'Supermarkt: jede Säule hat ihr Bildchen',
      karte.saeulen.every((z) => z.symbol)
    )
    pruefe(
      'Supermarkt: ein fehlendes Bildchen wird beanstandet',
      pruefeZahlenkarte({
        ...karte,
        saeulen: karte.saeulen.map((z, i) =>
          i ? z : { ...z, symbol: 'gibt-es-nicht.svg' }
        ),
      }).some((f) => f.includes('gibt-es-nicht.svg'))
    )
    pruefe(
      'Supermarkt: Form anders als am Vortag',
      form(karte) !== form(karteVom('2026-11-06')!)
    )
    const paare: [number, number][] = [
      [0.32, 0.43],
      [249.9, 317],
      [408, 489],
      [4.97, 5.75],
      [1.75, 1.84],
      [8.02, 7.4],
      [7.97, 6.83],
      [1.11, 0.75],
    ]
    paare.forEach(([vor, nach], i) => {
      const prozent = (nach / vor - 1) * 100
      pruefe(
        `Supermarkt: ${karte.saeulen[i].text} ${Math.round(prozent)} %`,
        Math.abs(karte.saeulen[i].wert - prozent) < 0.05
      )
      pruefe(
        `Supermarkt: ${karte.saeulen[i].text} steht so in der Beschreibung`,
        karte.text.includes(
          `${prozent > 0 ? '+' : '−'}${Math.abs(Math.round(prozent))} %`
        )
      )
    })
  }
}

/* 06.11.2026: Gold nach Kriegen und Krisen (Weltbank, Pink Sheet, Gold). */
{
  const karte = karteVom('2026-11-06')
  pruefe('Gold: Karte für den 06.11. sind waagerechte Balken', karte?.art === 'balken')
  if (karte?.art === 'balken') {
    pruefe(
      'Gold: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    pruefe(
      'Gold: Form anders als am Vortag',
      form(karte) !== form(karteVom('2026-11-05')!)
    )
    /* Monat davor → zwölfter Monat ab Beginn (2026: Oktober), $ je Unze. */
    const paare: [number, number][] = [
      [103, 152],
      [208, 455],
      [460, 413],
      [272, 310],
      [839, 949],
      [1597, 1808],
      [1816, 1898],
      [4753, 4105],
    ]
    paare.forEach(([vor, nach], i) => {
      const prozent = (nach / vor - 1) * 100
      pruefe(
        `Gold: ${karte.balken[i].marke} ${Math.round(prozent)} %`,
        Math.abs(karte.balken[i].wert - prozent) < 0.05
      )
      pruefe(
        `Gold: ${karte.balken[i].marke} steht so in der Beschreibung`,
        karte.text.includes(
          `${prozent > 0 ? '+' : '−'}${Math.abs(Math.round(prozent))} %`
        )
      )
    })
    pruefe(
      'Gold: Heldenzahl ist der Iran-Balken',
      karte.helden[0].wert === `−${Math.abs(Math.round(karte.balken[7].wert))} %`
    )
  }
}

/* 04.11.2026: Ergebnis der US-Zwischenwahl (AP über tagesschau, CNBC Election Desk). */
{
  const karte = karteVom('2026-11-04')
  pruefe('Wahl: Karte für den 04.11. zeigt die Kammern', karte?.art === 'kammern')
  if (karte?.art === 'kammern') {
    pruefe(
      'Wahl: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    pruefe(
      'Wahl: Form anders als am Vortag',
      form(karte) !== form(karteVom('2026-11-03')!)
    )
    pruefe('Wahl: ausnahmsweise ab 10:30', karte.ab === '10:30')
    for (const z of ['51', '53', '245', '160', '218'])
      pruefe(`Wahl: ${z} steht in der Beschreibung`, karte.text.includes(z))
  }
}

/* 03.11.2026: Atomwaffen weltweit (FAS 2026, Our World in Data). */
{
  const karte = karteVom('2026-11-03')
  pruefe('Atom: Karte für den 03.11. ist eine Vielfachkarte', karte?.art === 'vielfach')
  if (karte?.art === 'vielfach') {
    pruefe(
      'Atom: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    pruefe(
      'Atom: Form anders als am Vortag',
      form(karte) !== form(karteVom('2026-11-02')!)
    )
    const welt = karte.gesamt.punkte
    pruefe(
      'Atom: Welt 1986 70.374, 2026 12.187',
      welt[41] === 70374 && welt.at(-1) === 12187 && Math.max(...welt) === 70374
    )
    pruefe('Atom: −83 % seit 1986', Math.round((12187 / 70374 - 1) * 100) === -83)
    const summe = karte.teile.reduce((a, t) => a + t.punkte.at(-1)!, 0)
    pruefe(
      'Atom: neun Länder ergeben 9.745 (FAS-Militärbestand)',
      karte.teile.length === 9 && summe === 9745 && karte.text.includes('9.745')
    )
    for (const t of karte.teile)
      pruefe(
        `Atom: ${t.name} ${t.wert} = letzter Wert`,
        t.wert === t.punkte.at(-1)!.toLocaleString('de-DE') &&
          karte.text.includes(`${t.name}: ${t.wert}`)
      )
  }
}

/* 02.11.2026: Lagarde geht vorzeitig – Amtszeiten der EZB-Präsidenten (Wikipedia, Tagesschau). */
{
  const karte = karteVom('2026-11-05')
  pruefe('EZB: Karte für den 05.11. ist ein Zeitstrahl', karte?.art === 'zeitstrahl')
  pruefe('EZB: Form anders als am Vortag', form(karte!) !== form(karteVom('2026-11-04')!))
  if (karte?.art === 'zeitstrahl') {
    pruefe(
      'EZB: keine Beanstandung',
      pruefeZahlenkarte(karte).length === 0,
      pruefeZahlenkarte(karte).join(' | ')
    )
    const jahre = (a: string, b: string) =>
      (Date.parse(b) - Date.parse(a)) / (365.25 * 24 * 3600 * 1000)
    for (const b of karte.balken) {
      const gerechnet = jahre(b.beginn, b.ende).toLocaleString('de-DE', {
        maximumFractionDigits: 1,
      })
      pruefe(
        `EZB: ${b.name} ${b.text} passt zur Amtszeit (${gerechnet})`,
        b.text === `${gerechnet} J.`
      )
    }
    pruefe(
      'EZB: zweite Seite mit drei möglichen Nachfolgern',
      karte.zweiteSeite?.personen.length === 3
    )
    pruefe(
      'EZB: zweite Seite ohne Beanstandung (außer Text, den trägt Seite 1)',
      karte.zweiteSeite !== undefined &&
        pruefeZahlenkarte(karte.zweiteSeite).every((f) =>
          /Beschrift|Text|text|Schlagw|schlagw/.test(f)
        )
    )
    for (const pe of karte.zweiteSeite?.personen ?? [])
      pruefe(`EZB: ${pe.name} steht in der Beschreibung`, karte.text.includes(pe.name))
    pruefe(
      'EZB: Lagarde geht am 7. Februar 2027',
      karte.balken.at(-1)?.ende === '2027-02-07'
    )
    pruefe(
      'EZB: Heldenzahl ist Lagardes Amtszeit',
      karte.helden[0].wert === `${karte.balken.at(-1)?.text.replace(' J.', '')} Jahre`
    )
    pruefe(
      'EZB: Form anders als am Vortag',
      form(karte) !== form(karteVom('2026-11-01')!)
    )
    const kaputt = {
      ...karte,
      balken: [{ ...karte.balken[0], ende: '1990-01-01' }, karte.balken[1]],
    }
    pruefe(
      'Zeitstrahl: Ende vor Beginn wird beanstandet',
      pruefeZahlenkarte(kaputt).some((f) => f.includes('Beginn nicht vor Ende'))
    )
  }
}

/* Säulen im Hausstil: Rechnung, Prüfung, Bild – an einer Probekarte. */
{
  const probe: Zahlenkarte = {
    art: 'saeulen',
    datum: '2099-01-01',
    titel: [{ text: 'Probe' }, { text: 'mit Säulen', gruen: true }],
    erklaerung: 'Eine Probekarte für den Test.',
    stichzeile: 'Probe · eins bis drei',
    helden: [{ name: 'Mittel', wert: '+1,0 %', richtung: 'steigt' }],
    saeulen: [
      { text: 'A', wert: 2 },
      { text: 'B', wert: -1.5 },
      { text: 'C', wert: 2.5 },
    ],
    einheit: '%',
    fusszeile: 'Stand: Probe | Quelle: Probe',
    text: 'Probe.\n\nQuellen: Probe',
    schlagworte: ['probe', 'saeulen', 'test', 'boerse', 'aktien'],
  }
  pruefe(
    'Säulen: die Probekarte ist in Ordnung',
    pruefeZahlenkarte(probe).length === 0,
    pruefeZahlenkarte(probe).join(' | ')
  )
  pruefe(
    'Säulen: zwei Säulen werden beanstandet',
    pruefeZahlenkarte({ ...probe, saeulen: probe.saeulen.slice(0, 2) }).some((f) =>
      f.includes('Säulen')
    )
  )
  pruefe(
    'Hausstil: ein Titel über 22 Zeichen je Zeile wird beanstandet',
    pruefeZahlenkarte({
      ...probe,
      titel: [{ text: 'Ein viel zu langer Titel hier' }],
    }).some((f) => f.includes('22 Zeichen'))
  )
  const png = await zahlenkartePng(probe, readFileSync('public/logo.svg', 'utf8'))
  pruefe(
    'Säulen: das Bild ist ein PNG, auch mit negativem Wert',
    png.subarray(1, 4).toString() === 'PNG'
  )
}

/* Die Form wechselt: zwei Tage hintereinander nie dieselbe (Betreiber, 18.10.2026). */
const nachDatum = [...zahlenkarten].sort((a, b) => a.datum.localeCompare(b.datum))
for (let i = 1; i < nachDatum.length; i++)
  pruefe(
    `${nachDatum[i].datum}: Form „${form(nachDatum[i])}" nicht wie am Vortag`,
    form(nachDatum[i]) !== form(nachDatum[i - 1])
  )

/* 21.11.2026: Inflation Euroraum gegen Deutschland (HVPI, eingefroren aus zinsen.json). Erste vollautomatische Karte, neue Art `schere`. */
{
  const k = karteVom('2026-11-21')
  pruefe('Inflation: Karte für den 21.11. ist eine Schere', k?.art === 'schere')
  if (k?.art === 'schere') {
    pruefe(
      'Inflation: keine Beanstandung',
      pruefeZahlenkarte(k).length === 0,
      pruefeZahlenkarte(k).join(' | ')
    )
    pruefe(
      'Inflation: Form anders als am Vortag',
      form(k) !== form(karteVom('2026-11-20')!)
    )
    const ea = new Map(INFLATION_EURORAUM)
    const de = new Map(INFLATION_DEUTSCHLAND)
    pruefe(
      'Inflation: Oktober 2026 – 4,0 % und 2,9 %',
      ea.get('2026-10') === 4 && de.get('2026-10') === 2.9
    )
    pruefe(
      'Inflation: Oktober 2022 – Deutschland 11,6 %, Euroraum 10,6 %',
      de.get('2022-10') === 11.6 && ea.get('2022-10') === 10.6
    )
    const abstaende = INFLATION_EURORAUM.map(
      ([t, v]) => [t, Math.round((v - de.get(t)!) * 10) / 10] as const
    )
    const groesster = abstaende.reduce((m, x) => (x[1] > m[1] ? x : m))
    pruefe(
      'Inflation: 1,1 Punkte im Oktober 2026 ist der größte Vorsprung des Euroraums in der Reihe („in fünf Jahren nie“)',
      groesster[0] === '2026-10' &&
        groesster[1] === 1.1 &&
        abstaende.filter(([, d]) => d >= 1.1).length === 1
    )
    pruefe(
      'Inflation: 4,0 % ist der höchste Wert seit September 2023 (4,3 %)',
      ea.get('2023-09') === 4.3 &&
        INFLATION_EURORAUM.filter(([t, v]) => t > '2023-09' && t < '2026-10' && v >= 4)
          .length === 0
    )
    pruefe(
      'Inflation: Januar 2026 – 1,7 % und 2,1 %',
      ea.get('2026-01') === 1.7 && de.get('2026-01') === 2.1
    )
    pruefe(
      'Inflation: fünf Jahre, 60 Monate ab November 2021',
      INFLATION_EURORAUM.length === 60 && INFLATION_EURORAUM[0][0] === '2021-11'
    )
    const z = JSON.parse(readFileSync('data/snapshots/zinsen.json', 'utf8')).reihen
    pruefe(
      'Inflation: eingefrorene Reihe stimmt mit zinsen.json überein, soweit dort noch vorhanden',
      (z.inflation.verlauf as { t: string; wert: number }[]).every(
        (p) => !ea.has(p.t) || ea.get(p.t) === p.wert
      )
    )
    pruefe(
      'Inflation: Gegenprobe – eine Reihe mit anderen Tagen wird beanstandet',
      pruefeZahlenkarte({ ...k, b: { ...k.b, werte: k.b.werte.slice(1) } }).some((t) =>
        t.includes('verschieden lang')
      )
    )
    for (const zahl of [
      '4,0 %',
      '2,9 %',
      '1,1 Prozentpunkte',
      '11,6 %',
      '10,6 %',
      '20,8 %',
      '2,65 %',
      '2,15 %',
      '17. Dezember',
    ])
      pruefe(`Inflation: Beschriftung nennt ${zahl}`, k.text.includes(zahl))
  }
}

/* 22.11.2026: Autobauer 2026 (markets.json). Zweiter Beitrag des Tages – der Rangwechsel „US-Händler“ wurde vom Betreiber gelöscht. Neue Art `balkenliste`. */
{
  const k = karteVom('2026-11-22')
  pruefe('Autobauer: Karte für den 22.11. ist eine Balkenliste', k?.art === 'balkenliste')
  pruefe(
    'Autobauer: nur eine Karte am 22.11.',
    zahlenkarten.filter((z) => z.datum === '2026-11-22').length === 1
  )
  if (k?.art === 'balkenliste') {
    pruefe(
      'Autobauer: keine Beanstandung',
      pruefeZahlenkarte(k).length === 0,
      pruefeZahlenkarte(k).join(' | ')
    )
    pruefe(
      'Autobauer: Form anders als am Vortag',
      form(k) !== form(karteVom('2026-11-21')!)
    )
    const m = JSON.parse(readFileSync('data/snapshots/markets.json', 'utf8'))
      .instruments as Record<string, { points: { d: string; c: number }[] }>
    const symbol: Record<string, string> = {
      Honda: 'honda',
      Ferrari: 'ferrari',
      Toyota: 'toyota',
      'General Motors': 'general-motors',
      Porsche: 'porsche-ag',
      Tesla: 'tesla',
      BYD: 'byd',
      'Mercedes-Benz': 'mercedes-benz',
      Volkswagen: 'volkswagen',
      BMW: 'bmw',
      Stellantis: 'stellantis',
    }
    for (const z of k.zeilen) {
      const p = m[symbol[z.name]].points
      const basis = p.filter((x) => x.d <= '2025-12-31').at(-1)!.c
      const ende = p.filter((x) => x.d <= '2026-11-19').at(-1)!
      const soll = Math.round((ende.c / basis - 1) * 1000) / 10
      pruefe(
        `Autobauer: ${z.name} ${soll} % aus markets.json`,
        Math.abs(soll - z.wert) < 0.051,
        `${z.wert}`
      )
      pruefe(
        `Autobauer: ${z.name} – Schluss vom 19.11. vorhanden`,
        ende.d === '2026-11-19'
      )
    }
    pruefe(
      'Autobauer: vier von elf im Plus',
      k.zeilen.filter((z) => z.wert > 0).length === 4 && k.zeilen.length === 11
    )
    pruefe(
      'Autobauer: BMW, VW, Mercedes je mehr als ein Drittel verloren',
      ['BMW', 'Volkswagen', 'Mercedes-Benz'].every(
        (n) => k.zeilen.find((z) => z.name === n)!.wert < -100 / 3
      )
    )
    pruefe(
      'Autobauer: keiner der Deutschen im Plus',
      k.zeilen.filter((z) => z.zusatz?.startsWith('Xetra')).every((z) => z.wert < 0)
    )
    pruefe(
      'Autobauer: Gegenprobe – unsortierte Zeilen werden beanstandet',
      pruefeZahlenkarte({ ...k, zeilen: [...k.zeilen].reverse() }).some((t) =>
        t.includes('absteigend')
      )
    )
    for (const z of [
      'BMW: −41,7 %',
      'Stellantis: −67,5 %',
      'Honda: +16,5 %',
      '25 %',
      '15 %',
    ])
      pruefe(`Autobauer: Beschriftung nennt ${z}`, k.text.includes(z))
  }
}

/* 23.11.2026, zweiter Versuch: Huang ist zurück (Yahoo Finance über quellen-holen, eingefroren). Der Öl/KI-Beitrag wurde vom Betreiber herausgenommen. */
{
  const k = karteVom('2026-11-23')
  pruefe('Nvidia-Comeback: Karte für den 23.11. ist eine Linie', k?.art === 'linie')
  pruefe(
    'Nvidia-Comeback: nur eine Karte am 23.11.',
    zahlenkarten.filter((z) => z.datum === '2026-11-23').length === 1
  )
  if (k?.art === 'linie') {
    pruefe(
      'Nvidia-Comeback: keine Beanstandung',
      pruefeZahlenkarte(k).length === 0,
      pruefeZahlenkarte(k).join(' | ')
    )
    pruefe(
      'Nvidia-Comeback: Form anders als am Vortag',
      form(k) !== form(karteVom('2026-11-22')!)
    )
    const r = new Map(NVIDIA_COMEBACK)
    const hoch = NVIDIA_COMEBACK.reduce((x, y) => (y[1] > x[1] ? y : x))
    pruefe(
      'Nvidia-Comeback: Hoch 6.10. bei 239,24 $',
      hoch[0] === '2026-10-06' && hoch[1] === 239.24
    )
    pruefe(
      'Nvidia-Comeback: 18.11. und 20.11. wie in markets.json',
      r.get('2026-11-18') === 150.96 && r.get('2026-11-20') === 125.53
    )
    const m = JSON.parse(readFileSync('data/snapshots/markets.json', 'utf8')).instruments
      .nvidia.points as { d: string; c: number }[]
    pruefe(
      'Nvidia-Comeback: 20.11. in markets.json ebenfalls 125,53 $',
      m.find((x) => x.d === '2026-11-20')?.c === 125.53
    )
    pruefe(
      'Nvidia-Comeback: −47,5 % vom Hoch zum 20.11.',
      Math.round((125.53 / 239.24 - 1) * 1000) / 10 === -47.5
    )
    pruefe(
      'Nvidia-Comeback: +33,1 % am 23.11.',
      Math.round((r.get('2026-11-23')! / 125.53 - 1) * 1000) / 10 === 33.1
    )
    pruefe(
      'Nvidia-Comeback: der letzte Wert ist als Stand im Handel gekennzeichnet',
      k.text.includes('kein Schlusskurs') && k.fusszeile.includes('16:15')
    )
    pruefe(
      'Nvidia-Comeback: Gegenprobe – ein Punkt außerhalb der Reihe wird beanstandet',
      pruefeZahlenkarte({ ...k, punkte: [{ d: '2026-11-21', text: 'x' }] }).some((t) =>
        t.includes('nicht in der Reihe')
      )
    )
    for (const z of ['239,24 $', '125,53 $', '167,02 $', '+33,1 %', '−47,5 %', '+8,5 %'])
      pruefe(`Nvidia-Comeback: Beschriftung nennt ${z}`, k.text.includes(z))
  }
}

/* 24.11.2026: Schwarzer Montag? Mythos oder Fakt (DAX seit 1988, Yahoo Finance). Karussell, Ideenpool Nr. 1. */
{
  const k = karteVom('2026-11-24')
  pruefe(
    'Montag: Karte für den 24.11. ist ein Dossier mit vier Seiten',
    k?.art === 'dossier' && zahlenkarteSeiten(k) === 4
  )
  if (k?.art === 'dossier') {
    pruefe(
      'Montag: keine Beanstandung',
      pruefeZahlenkarte(k).length === 0,
      pruefeZahlenkarte(k).join(' | ')
    )
    pruefe('Montag: Form anders als am Vortag', form(k) !== form(karteVom('2026-11-23')!))
    const zaehle = (liste: readonly { wochentag: string }[], w: string) =>
      liste.filter((t) => t.wochentag === w).length
    pruefe(
      'Montag: 5 der 10 schwärzesten Tage sind Montage',
      zaehle(DAX_SCHWAERZESTE.slice(0, 10), 'Mo') === 5
    )
    pruefe(
      'Montag: 5 der 8 schwärzesten Tage sind Montage',
      zaehle(DAX_SCHWAERZESTE.slice(0, 8), 'Mo') === 5
    )
    pruefe('Montag: 5 der 10 besten Tage sind Montage', zaehle(DAX_BESTE, 'Mo') === 5)
    pruefe(
      'Montag: schwärzeste Liste absteigend sortiert',
      DAX_SCHWAERZESTE.every(
        (t, i) => i === 0 || t.prozent >= DAX_SCHWAERZESTE[i - 1].prozent
      )
    )
    pruefe(
      'Montag: jede Tagesveränderung passt zu Schluss und Vortag',
      [...DAX_SCHWAERZESTE, ...DAX_BESTE].every(
        (t) => Math.abs((t.schluss / t.vortag - 1) * 100 - t.prozent) < 0.01
      )
    )
    pruefe(
      'Montag: Wochentag stimmt mit dem Datum',
      [...DAX_SCHWAERZESTE, ...DAX_BESTE].every(
        (t) =>
          ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][
            new Date(`${t.tag}T12:00:00Z`).getUTCDay()
          ] === t.wochentag
      )
    )
    const raster = k.teile.find((t) => t.art === 'punktraster')
    pruefe(
      'Montag: Punktraster = Verteilung der 50 schwärzesten Tage (×2)',
      raster?.art === 'punktraster' &&
        raster.teile.every(
          (t) =>
            t.punkte ===
            2 *
              zaehle(
                DAX_SCHWAERZESTE,
                (
                  {
                    Montag: 'Mo',
                    Dienstag: 'Di',
                    Mittwoch: 'Mi',
                    Donnerstag: 'Do',
                    Freitag: 'Fr',
                  } as Record<string, string>
                )[t.name]
              )
        ) &&
        raster.teile.reduce((a, t) => a + t.punkte, 0) === 100
    )
    const balken = k.teile.find((t) => t.art === 'balkenliste')
    const name = {
      Mo: 'Montag',
      Di: 'Dienstag',
      Mi: 'Mittwoch',
      Do: 'Donnerstag',
      Fr: 'Freitag',
    } as const
    pruefe(
      'Montag: Balken = Ø je Wochentag, drei Stellen',
      balken?.art === 'balkenliste' &&
        DAX_WOCHENTAGE.every(
          (w) =>
            balken.zeilen.find((z) => z.name === name[w.wochentag])?.wert ===
            Math.round(w.schnitt * 1000) / 1000
        )
    )
    pruefe(
      'Montag: Montag hat den höchsten Schnitt',
      DAX_WOCHENTAGE.every((w) => w.schnitt <= DAX_WOCHENTAGE[0].schnitt)
    )
    pruefe('Montag: 9.837 Tage', DAX_WOCHENTAGE.reduce((a, w) => a + w.tage, 0) === 9837)
    pruefe(
      'Montag: Gegenprobe – Punktraster mit 99 Punkten wird beanstandet',
      raster?.art === 'punktraster' &&
        pruefeZahlenkarte({
          ...raster,
          teile: raster.teile.map((t, i) =>
            i === 0 ? { ...t, punkte: t.punkte - 1 } : t
          ),
        }).length > 0
    )
    for (const z of ['+0,071 %', '+0,014 %', '−13,1 %', '9.837', '17'])
      pruefe(`Montag: Beschriftung nennt ${z}`, k.text.includes(z))
  }
}

/* 25.11.2026: Thanksgiving-Woche (S&P 500, Yahoo Finance). Einseiter, neue Art `jahreskacheln`. */
{
  const k = karteVom('2026-11-25')
  pruefe(
    'Thanksgiving: Karte für den 25.11. sind Jahreskacheln',
    k?.art === 'jahreskacheln'
  )
  if (k?.art === 'jahreskacheln') {
    pruefe(
      'Thanksgiving: keine Beanstandung',
      pruefeZahlenkarte(k).length === 0,
      pruefeZahlenkarte(k).join(' | ')
    )
    pruefe(
      'Thanksgiving: Form anders als am Vortag',
      form(k) !== form(karteVom('2026-11-24')!)
    )
    pruefe(
      'Thanksgiving: jede Woche aus Start- und Endschluss nachgerechnet',
      THANKSGIVING_WOCHEN.every(
        (w) => Math.abs((w.bfSchluss / w.startSchluss - 1) * 100 - w.woche) < 0.006
      )
    )
    pruefe(
      'Thanksgiving: Thanksgiving ist jeweils der vierte Donnerstag im November',
      THANKSGIVING_WOCHEN.every((w) => {
        const d = new Date(`${w.thanksgiving}T12:00:00Z`)
        return (
          d.getUTCDay() === 4 &&
          d.getUTCMonth() === 10 &&
          d.getUTCDate() >= 22 &&
          d.getUTCDate() <= 28
        )
      })
    )
    pruefe(
      'Thanksgiving: Black Friday ist der Tag danach, Start der Freitag davor',
      THANKSGIVING_WOCHEN.every(
        (w) =>
          Date.parse(w.blackFriday) - Date.parse(w.thanksgiving) === 864e5 &&
          Date.parse(w.thanksgiving) - Date.parse(w.start) === 6 * 864e5
      )
    )
    const plus = THANKSGIVING_WOCHEN.filter((w) => w.woche > 0).length
    const schnitt =
      THANKSGIVING_WOCHEN.reduce((a, w) => a + w.woche, 0) / THANKSGIVING_WOCHEN.length
    pruefe(
      'Thanksgiving: 14 von 20 im Plus, Ø +0,8 %',
      plus === 14 &&
        THANKSGIVING_WOCHEN.length === 20 &&
        Math.round(schnitt * 10) / 10 === 0.8
    )
    const bf = THANKSGIVING_WOCHEN.map((w) => w.nurBlackFriday)
    pruefe(
      'Thanksgiving: Black Friday 10 von 20 im Plus, Ø −0,04 %',
      bf.filter((v) => v > 0).length === 10 &&
        Math.round((bf.reduce((a, v) => a + v, 0) / 20) * 100) / 100 === -0.04
    )
    const b = THANKSGIVING_2026_BISHER
    pruefe(
      'Thanksgiving: 2026 bisher +4,21 %',
      Math.round((b.bisSchluss / b.startSchluss - 1) * 10000) / 100 === 4.21 &&
        k.aktuell?.wert === 4.21
    )
    pruefe(
      'Thanksgiving: stärker als 2026 bisher nur 2008',
      THANKSGIVING_WOCHEN.filter((w) => w.woche > 4.21)
        .map((w) => w.jahr)
        .join() === '2008'
    )
    const m = JSON.parse(readFileSync('data/snapshots/markets.json', 'utf8')).instruments
      .sp500.points as { d: string; c: number }[]
    pruefe(
      'Thanksgiving: 20.11. und 24.11. wie in markets.json',
      m.find((x) => x.d === '2026-11-20')?.c === 6910.39 &&
        m.find((x) => x.d === '2026-11-24')?.c === 7201.09
    )
    pruefe(
      'Thanksgiving: Gegenprobe – ein Wert, der mit einer Stelle wie 0 aussähe, wird beanstandet',
      pruefeZahlenkarte({ ...k, stellen: 1 }).some((t) => t.includes('wie 0'))
    )
    for (const z of [
      '4,2 %',
      '14 von 20',
      '+0,8 %',
      '12,0 %',
      '−4,7 %',
      '10 von 20',
      '−0,04 %',
    ])
      pruefe(`Thanksgiving: Beschriftung nennt ${z}`, k.text.includes(z))
  }
}

/* 26.11.2026: Korrektur oder Bärenmarkt? Karussell, neue Arten `zonen` und `begriff`. */
{
  const k = karteVom('2026-11-26')
  pruefe('Korrektur: Karte für den 26.11. ist ein Dossier', k?.art === 'dossier')
  if (k?.art === 'dossier') {
    pruefe(
      'Korrektur: keine Beanstandung',
      pruefeZahlenkarte(k).length === 0,
      pruefeZahlenkarte(k).join(' | ')
    )
    pruefe(
      'Korrektur: Form anders als am Vortag',
      form(k) !== form(karteVom('2026-11-25')!)
    )
    pruefe(
      'Korrektur: vier Seiten, erst Zonen, dann drei Begriffe',
      k.teile.length === 4 &&
        k.teile[0].art === 'zonen' &&
        k.teile.slice(1).every((t) => t.art === 'begriff')
    )
    const z = k.teile[0]
    if (z.art === 'zonen') {
      const fach = (name: string) =>
        zoneVon(z, z.zeilen.find((r) => r.name === name)!.wert)
      pruefe(
        'Korrektur: DAX im Rückgang, S&P 500 und Nasdaq-100 in der Korrektur, Gold und Bitcoin im Bärenmarkt',
        fach('DAX') === 0 &&
          fach('S&P 500') === 1 &&
          fach('Nasdaq-100') === 1 &&
          fach('Gold') === 2 &&
          fach('Bitcoin') === 2
      )
      const anzahl = [0, 1, 2].map(
        (i) => z.zeilen.filter((r) => zoneVon(z, r.wert) === i).length
      )
      pruefe(
        'Korrektur: Satz „Nur einer ohne Korrektur … Vier sind im Bärenmarkt“ stimmt',
        anzahl[0] === 1 && anzahl[1] === 4 && anzahl[2] === 4,
        anzahl.join('/')
      )
      pruefe(
        'Korrektur: Grenze zählt zum tieferen Fach (genau 10 % ist Korrektur)',
        zoneVon(z, 10) === 1 && zoneVon(z, 9.99) === 0 && zoneVon(z, 20) === 2
      )
      /* Gegenprobe: eine Zeile, deren heutiger Stand tiefer liegt als der tiefste, muss beanstandet werden. */
      pruefe(
        'Korrektur: Zonen beanstanden „jetzt“ tiefer als das Tief',
        zonenArt.pruefe({
          ...z,
          zeilen: [...z.zeilen.slice(0, -1), { name: 'Falsch', wert: 50, jetzt: 54 }],
        }).length > 0
      )
    }
    pruefe(
      'Korrektur: Tief und heutiger Abstand je Wert aus den Kursen nachgerechnet',
      ABSTAND_ZUM_HOCH.every(
        (r) => r.tief <= r.kurs && r.tief < r.hoch && r.hochAm < r.tiefAm
      ) &&
        Math.round((1 - ABSTAND_ZUM_HOCH[1].tief / ABSTAND_ZUM_HOCH[1].hoch) * 1000) /
          10 ===
          11.6
    )
    const sp = abstandZumHoch(SP500_HERBST)
    const nq = abstandZumHoch(NASDAQ100_HERBST)
    const au = abstandZumHoch(GOLD_2026)
    pruefe(
      'Korrektur: S&P 500 Hoch 6.10., Tief 20.11. −11,6 %, 25.11. −8,1 %',
      sp.hoch[0] === '2026-10-06' &&
        sp.tief[0] === '2026-11-20' &&
        sp.tiefProzent.toFixed(1) === '-11.6' &&
        sp.prozent.toFixed(1) === '-8.1'
    )
    pruefe(
      'Korrektur: Nasdaq-100 am 20.11. −19,8 % – 0,2 Punkte vor der Grenze, nicht darüber',
      nq.tief[0] === '2026-11-20' &&
        nq.tiefProzent > -20 &&
        (20 + nq.tiefProzent).toFixed(1) === '0.2'
    )
    pruefe(
      'Korrektur: Gold Hoch 29.1., Tief 20.11. −33,9 %, 25.11. −33,5 % (Schluss, nicht laufender Kurs)',
      au.hoch[0] === '2026-01-29' &&
        au.tief[0] === '2026-11-20' &&
        au.tiefProzent.toFixed(1) === '-33.9' &&
        au.prozent.toFixed(1) === '-33.5' &&
        GOLD_2026.filter(([d]) => d === '2026-11-25').length === 1
    )
    pruefe(
      'Korrektur: Beschriftung nennt die Wikipedia-Quelle und keine Prognose',
      k.text.includes('Wikipedia') &&
        k.text.includes('Eine eigene Prognose geben wir nicht.')
    )
  }
}

/* 27.11.2026: Black Friday – Gewinn je 100 $ Umsatz (SEC). Karussell: Schätzfrage (2 Seiten) + Kreise. */
{
  const k = karteVom('2026-11-27')
  pruefe('Black Friday: Karte für den 27.11. ist ein Dossier', k?.art === 'dossier')
  if (k?.art === 'dossier') {
    pruefe(
      'Black Friday: keine Beanstandung',
      pruefeZahlenkarte(k).length === 0,
      pruefeZahlenkarte(k).join(' | ')
    )
    pruefe(
      'Black Friday: Form anders als am Vortag',
      form(k) !== form(karteVom('2026-11-26')!)
    )
    pruefe(
      'Black Friday: drei Seiten – Frage, Auflösung, Kreise',
      zahlenkarteSeiten(k) === 3 &&
        k.teile[0].art === 'schaetzfrage' &&
        k.teile[1].art === 'kreise'
    )
    const je100 = (n: string) => {
      const m = MARGEN_SEC.find((x) => x.name === n)!
      return Math.round((m.gewinn / m.umsatz) * 1000) / 10
    }
    const kr = k.teile[1]
    pruefe(
      'Black Friday: jeder Kreis aus Umsatz und Gewinn der SEC nachgerechnet',
      kr.art === 'kreise' &&
        kr.kreise.length === MARGEN_SEC.length &&
        kr.kreise.every((c) => c.wert === je100(c.name))
    )
    const q = k.teile[0]
    pruefe(
      'Black Friday: Antwort der Schätzfrage = Walmart 3,1 $',
      q.art === 'schaetzfrage' && q.fragen[0].antwort === je100('Walmart')
    )
    const wmt = MARGEN_SEC.find((x) => x.name === 'Walmart')!
    const nvda = MARGEN_SEC.find((x) => x.name === 'Nvidia')!
    pruefe(
      'Black Friday: „mit einem Drittel des Umsatzes mehr als das Fünffache“ stimmt',
      Math.abs(nvda.umsatz / wmt.umsatz - 1 / 3) < 0.04 && nvda.gewinn / wmt.gewinn > 5
    )
    /* Gegenprobe: Mehr als sieben Seiten über alle Teile werden beanstandet. */
    pruefe(
      'Dossier: drei Schätzfragen (6 Seiten) plus zwei Kreise sind zu viel',
      q.art === 'schaetzfrage' &&
        dossierArt
          .pruefe({
            ...k,
            teile: [{ ...q, fragen: [q.fragen[0], q.fragen[0], q.fragen[0]] }, kr, kr],
          })
          .some((f) => f.includes('8 Seiten'))
    )
  }
}

/* 28.11.2026: Kinder pro Frau – EU-weit unter 2 (Weltbank 2024). Einseiter, laenderkarte. */
{
  const k = karteVom('2026-11-28')
  pruefe('Geburten: Karte für den 28.11. ist eine Länderkarte', k?.art === 'laenderkarte')
  if (k?.art === 'laenderkarte') {
    pruefe(
      'Geburten: keine Beanstandung',
      pruefeZahlenkarte(k).length === 0,
      pruefeZahlenkarte(k).join(' | ')
    )
    pruefe(
      'Geburten: Form anders als am Vortag',
      form(k) !== form(karteVom('2026-11-27')!)
    )
    const EU27 = [
      'AUT',
      'BEL',
      'BGR',
      'HRV',
      'CYP',
      'CZE',
      'DNK',
      'EST',
      'FIN',
      'FRA',
      'DEU',
      'GRC',
      'HUN',
      'IRL',
      'ITA',
      'LVA',
      'LTU',
      'LUX',
      'MLT',
      'NLD',
      'POL',
      'PRT',
      'ROU',
      'SVK',
      'SVN',
      'ESP',
      'SWE',
    ]
    pruefe(
      'Geburten: alle 27 EU-Länder auf der Karte und alle unter 2',
      EU27.every((c) => typeof k.werte[c] === 'number' && k.werte[c] < 2)
    )
    const eu = EU27.map((c) => [c, GEBURTENZIFFER_2024[c]] as const)
    const hoechst = eu.reduce((a, b) => (b[1] > a[1] ? b : a))
    const tiefst = eu.reduce((a, b) => (b[1] < a[1] ? b : a))
    pruefe(
      'Geburten: höchster EU-Wert Bulgarien 1,72, niedrigster Malta 1,01, Deutschland 1,36',
      hoechst[0] === 'BGR' &&
        hoechst[1] === 1.72 &&
        tiefst[0] === 'MLT' &&
        tiefst[1] === 1.01 &&
        GEBURTENZIFFER_2024.DEU === 1.36
    )
    pruefe(
      'Geburten: die Beschriftung nennt die Ausnahme Monaco',
      k.text.includes('Monaco bei 2,10')
    )
  }
}

/* 29.11.2026: Eine Woche, zwei Extreme – Marktbreite (eigene Zählung). Einseiter, tacho. */
{
  const k = karteVom('2026-11-29')
  pruefe('Marktbreite: Karte für den 29.11. ist ein Tacho', k?.art === 'tacho')
  if (k?.art === 'tacho') {
    pruefe(
      'Marktbreite: keine Beanstandung',
      pruefeZahlenkarte(k).length === 0,
      pruefeZahlenkarte(k).join(' | ')
    )
    pruefe(
      'Marktbreite: Form anders als am Vortag',
      form(k) !== form(karteVom('2026-11-28')!)
    )
    const { freitag, freitagDavor, hoechsterTag } = MARKTBREITE
    pruefe(
      'Marktbreite: Tacho-Werte aus der eingefrorenen Zählung',
      k.von.wert === freitagDavor.steigend &&
        k.ist.wert === freitag.steigend &&
        k.bis.wert === hoechsterTag.steigend
    )
    pruefe(
      'Marktbreite: „1.027 Aktien“ stimmt an beiden Freitagen',
      freitag.steigend + freitag.fallend + freitag.unveraendert === 1027 &&
        freitagDavor.steigend + freitagDavor.fallend + freitagDavor.unveraendert === 1027
    )
    const reihe = (
      JSON.parse(readFileSync('data/snapshots/marktbreite.json', 'utf8')) as {
        reihe: { d: string; steigend: number }[]
      }
    ).reihe
    pruefe(
      'Marktbreite: zwischen 8.4. und 27.11. kein Tag mit mehr Aktien im Plus, und keiner davor über 818',
      reihe
        .filter((p) => p.d > '2026-04-08' && p.d < '2026-11-27')
        .every((p) => p.steigend < 815) &&
        reihe.filter((p) => p.d <= '2026-11-27').every((p) => p.steigend <= 818)
    )
  }
}

/* 30.11.2026: JPMorgan wiegt Europa auf – Banken nach Börsenwert. Karussell aus stapel, marktkarte, kuchen. */
{
  const k = karteVom('2026-11-30')
  pruefe('Banken: Karte für den 30.11. ist ein Dossier', k?.art === 'dossier')
  if (k?.art === 'dossier') {
    pruefe(
      'Banken: keine Beanstandung',
      pruefeZahlenkarte(k).length === 0,
      pruefeZahlenkarte(k).join(' | ')
    )
    pruefe('Banken: Form anders als am Vortag', form(k) !== form(karteVom('2026-11-29')!))
    const wert = (n: string) => BANKEN_NACH_WERT.find((b) => b.name === n)!.wert
    const EUROPA = [
      'United Kingdom',
      'Spain',
      'Switzerland',
      'Italy',
      'France',
      'Netherlands',
      'Germany',
      'Finland',
      'Sweden',
      'Denmark',
      'Norway',
      'Belgium',
      'Austria',
      'Ireland',
      'Poland',
    ]
    const europa5 = BANKEN_NACH_WERT.filter((b) => EUROPA.includes(b.land)).slice(0, 5)
    const summe5 = europa5.reduce((s, b) => s + b.wert, 0)
    pruefe(
      'Banken: Europas fünf wertvollste sind HSBC, Santander, UBS, BBVA, UniCredit – zusammen 854,4 Mrd. $',
      europa5.map((b) => b.name).join(',') ===
        'HSBC,Santander,UBS,Banco Bilbao Vizcaya Argentaria,UniCredit' &&
        summe5.toFixed(1) === '854.4',
      summe5.toFixed(2)
    )
    /* Gegenprobe: Mit der sechsten (BNP Paribas) wäre Europa vorn – der Satz hängt an genau fünf. */
    const sechste = BANKEN_NACH_WERT.filter((b) => EUROPA.includes(b.land))[5]
    pruefe(
      'Banken: JPMorgan > Europas Top 5, aber < Top 6',
      wert('JPMorgan Chase') > summe5 && wert('JPMorgan Chase') < summe5 + sechste.wert
    )
    const deutsch = wert('Deutsche Bank') + wert('Commerzbank')
    pruefe(
      'Banken: Deutsche Bank + Commerzbank 99,8 Mrd. $, JPMorgan 8,6-mal so viel',
      deutsch.toFixed(1) === '99.8' &&
        (wert('JPMorgan Chase') / deutsch).toFixed(1) === '8.6'
    )
    const stapel = k.teile[0]
    pruefe(
      'Banken: Stapel tragen die nachgerechneten Werte',
      stapel.art === 'stapel' &&
        Math.abs(stapel.stapel[0].wert - wert('JPMorgan Chase')) < 0.01 &&
        Math.abs(stapel.stapel[1].wert - summe5) < 0.01 &&
        Math.abs(stapel.stapel[2].wert - deutsch) < 0.01
    )
    const karte = k.teile[1]
    pruefe(
      'Banken: Marktkarte = die zehn ersten der Liste, Kursveränderung nachgerechnet',
      karte.art === 'marktkarte' &&
        karte.felder.length === 10 &&
        karte.felder.every(
          (f, i) =>
            Math.abs(f.gewicht - BANKEN_NACH_WERT[i].wert) < 0.01 &&
            Math.abs(
              f.aenderung -
                Number(
                  (
                    (BANKEN_KURS_2026[i].zuletzt.c / BANKEN_KURS_2026[i].vorjahr.c - 1) *
                    100
                  ).toFixed(1)
                )
            ) < 1e-9 &&
            BANKEN_KURS_2026[i].name === BANKEN_NACH_WERT[i].name
        )
    )
    const top50 = BANKEN_NACH_WERT.slice(0, 50)
    const gesamt = top50.reduce((s, b) => s + b.wert, 0)
    const anteil = (laender: string[]) =>
      Number(
        (
          (top50.filter((b) => laender.includes(b.land)).reduce((s, b) => s + b.wert, 0) /
            gesamt) *
          100
        ).toFixed(1)
      )
    const kuchen = k.teile[2]
    pruefe(
      'Banken: Kuchen – Anteile der Top 50 nachgerechnet, Summe 100',
      kuchen.art === 'kuchen' &&
        kuchen.stuecke[0].wert === anteil(['United States']) &&
        kuchen.stuecke[1].wert === anteil(['China']) &&
        kuchen.stuecke[2].wert ===
          anteil([
            'United Kingdom',
            'Spain',
            'Italy',
            'Switzerland',
            'France',
            'Netherlands',
          ]) &&
        kuchen.stuecke[4].wert === anteil(['India', 'Singapore']) &&
        Math.abs(kuchen.stuecke.reduce((s, x) => s + x.wert, 0) - 100) < 0.15
    )
    pruefe(
      'Banken: Unter den Top 50 kein Land außerhalb der Stücke vergessen',
      top50.every((b) =>
        [
          'United States',
          'China',
          'United Kingdom',
          'Spain',
          'Italy',
          'Switzerland',
          'France',
          'Netherlands',
          'Canada',
          'India',
          'Singapore',
          'Japan',
          'Australia',
          'Saudi Arabia',
          'Brazil',
          'Russia',
        ].includes(b.land)
      )
    )
  }
}

/* 01.12.2026: Nasdaq-Absturzwochen – und ein Jahr später. Einseiter, balkenliste. */
{
  const k = karteVom('2026-12-01')
  pruefe(
    'Nasdaq-Wochen: Karte für den 01.12. ist eine Balkenliste',
    k?.art === 'balkenliste'
  )
  if (k?.art === 'balkenliste') {
    pruefe(
      'Nasdaq-Wochen: keine Beanstandung',
      pruefeZahlenkarte(k).length === 0,
      pruefeZahlenkarte(k).join(' | ')
    )
    pruefe(
      'Nasdaq-Wochen: Form anders als am Vortag',
      form(k) !== form(karteVom('2026-11-30')!)
    )
    const w = NASDAQ100_WOCHEN
    pruefe(
      'Nasdaq-Wochen: Reihe ab 30.09.1985, ohne die laufende Woche ab 30.11.2026',
      w[0][0] === '1985-09-30' && w.at(-1)![0] === '2026-11-23'
    )
    const wochen = w
      .slice(1)
      .map(([d, c], i) => ({ d, i: i + 1, p: (c / w[i][1] - 1) * 100 }))
      .sort((a, b) => a.p - b.p)
    const danach = (i: number) => (w[i + 52][1] / w[i][1] - 1) * 100
    const top = wochen.slice(0, 10)
    const datumDe = (d: string) => {
      const [j, m, t] = d.split('-')
      return `${Number(t)}.${Number(m)}.${j}`
    }
    pruefe(
      'Nasdaq-Wochen: die zehn Zeilen sind die zehn schlimmsten Wochen, Wert = 52 Wochen danach',
      k.zeilen.length === 10 &&
        top.every((t) => {
          const z = k.zeilen.find((x) => x.name === `Woche ${datumDe(t.d)}`)
          return (
            z !== undefined &&
            z.wert === Number(danach(t.i).toFixed(1)) &&
            z.zusatz === `in der Woche −${Math.abs(t.p).toFixed(1).replace('.', ',')} %`
          )
        }),
      top.map((t) => `${t.d} ${t.p.toFixed(1)} ${danach(t.i).toFixed(1)}`).join(' | ')
    )
    /* Gegenprobe: Die Woche ab 16.11.2026 ist Platz 11 – knapp vor dem 24.02.2020 – und steht deshalb nicht in der Liste. */
    const platz = wochen.findIndex((x) => x.d === '2026-11-16') + 1
    pruefe(
      'Nasdaq-Wochen: Woche ab 16.11.2026 = −10,4 %, Platz 11 (nicht in den zehn)',
      platz === 11 &&
        wochen[10].p.toFixed(1) === '-10.4' &&
        wochen[11].d === '2020-02-24' &&
        !top.some((t) => t.d === '2026-11-16')
    )
    pruefe(
      'Nasdaq-Wochen: viermal höher, sechsmal tiefer – die sechs alle 2000/2001',
      top.filter((t) => danach(t.i) > 0).length === 4 &&
        top
          .filter((t) => danach(t.i) < 0)
          .every((t) => t.d.startsWith('2000') || t.d.startsWith('2001'))
    )
  }
}

/* 02.12.2026: Der Dezember im DAX – 18 von 25 im Plus. Einseiter, jahreskacheln. */
{
  const k = karteVom('2026-12-02')
  pruefe('Dezember: Karte für den 02.12. sind Jahreskacheln', k?.art === 'jahreskacheln')
  if (k?.art === 'jahreskacheln') {
    pruefe(
      'Dezember: keine Beanstandung',
      pruefeZahlenkarte(k).length === 0,
      pruefeZahlenkarte(k).join(' | ')
    )
    pruefe(
      'Dezember: Form anders als am Vortag',
      form(k) !== form(karteVom('2026-12-01')!)
    )
    pruefe(
      'Dezember: Reihe Dezember 1987 bis November 2026, ohne den laufenden Dezember',
      DAX_MONATE[0][0] === '1987-12' && DAX_MONATE.at(-1)![0] === '2026-11'
    )
    const je: Record<string, number[]> = {}
    for (let i = 1; i < DAX_MONATE.length; i++) {
      const [monat, schluss] = DAX_MONATE[i]
      const jahr = Number(monat.slice(0, 4))
      if (jahr < 1988 || jahr > 2025) continue
      ;(je[monat.slice(5)] ??= []).push((schluss / DAX_MONATE[i - 1][1] - 1) * 100)
    }
    const plus = (m: string) => je[m].filter((v) => v > 0).length
    const schnitt = (m: string) => je[m].reduce((a, b) => a + b, 0) / je[m].length
    const dez = k.jahre
    pruefe(
      'Dezember: 25 Jahre 2001–2025, 18 im Plus, Ø +1,2 %, bester 2016 +7,9, schlechtester 2002 −12,9',
      dez.length === 25 &&
        dez[0].jahr === 2001 &&
        dez.at(-1)!.jahr === 2025 &&
        dez.filter((j) => j.wert > 0).length === 18 &&
        je['12'].slice(13).reduce((a, b) => a + b, 0) / 25 > 1.15 &&
        je['12'].slice(13).reduce((a, b) => a + b, 0) / 25 < 1.25 &&
        Math.max(...dez.map((j) => j.wert)) === 7.9 &&
        dez.find((j) => j.wert === 7.9)!.jahr === 2016 &&
        Math.min(...dez.map((j) => j.wert)) === -12.9 &&
        dez.find((j) => j.wert === -12.9)!.jahr === 2002
    )
    /* Gegenprobe: „kein Monat öfter“ – der nächste ist April mit 27; im Mittel liegen November und April vorn. */
    const monate = Object.keys(je)
    pruefe(
      'Dezember: 28 von 38 seit 1988, kein Monat öfter (April 27); Ø 2,2 % hinter November 2,6 und April 2,5',
      je['12'].length === 38 &&
        plus('12') === 28 &&
        monate.every((m) => m === '12' || plus(m) < 28) &&
        plus('04') === 27 &&
        schnitt('12').toFixed(1) === '2.2' &&
        schnitt('11').toFixed(1) === '2.6' &&
        schnitt('04').toFixed(1) === '2.5' &&
        monate
          .filter((m) => schnitt(m) > schnitt('12'))
          .sort()
          .join(',') === '04,11'
    )
  }
}

/* 03.12.2026: Zehn Jahre später – Karussell damalsheute, abstuerze, rangwechsel. */
{
  const k = karteVom('2026-12-03')
  pruefe('Zehn Jahre: Karte für den 03.12. ist ein Dossier', k?.art === 'dossier')
  if (k?.art === 'dossier') {
    pruefe(
      'Zehn Jahre: keine Beanstandung',
      pruefeZahlenkarte(k).length === 0,
      pruefeZahlenkarte(k).join(' | ')
    )
    pruefe('Zehn Jahre: drei Seiten', zahlenkarteSeiten(k) === 3)
    pruefe(
      'Zehn Jahre: Form anders als am Vortag',
      form(k) !== form(karteVom('2026-12-02')!)
    )
    const [dh, st, rw] = k.teile
    pruefe(
      'Zehn Jahre: Arten damalsheute, abstuerze, rangwechsel',
      dh.art === 'damalsheute' && st.art === 'abstuerze' && rw.art === 'rangwechsel'
    )
    const faktor = ZEHN_JAHRE.Bitcoin[5] / ZEHN_JAHRE.Bitcoin[0]
    pruefe(
      'Zehn Jahre: „fast 76-mal“ stimmt (75,5 bis 76)',
      faktor > 75.5 && faktor < 76,
      String(faktor)
    )
    /* Gegenprobe: Kein anderer Wert kommt auch nur auf das Zehnfache. */
    pruefe(
      'Zehn Jahre: Bitcoin ist der einzige über dem Zehnfachen',
      Object.entries(ZEHN_JAHRE)
        .filter(([, r]) => r[5] / r[0] > 10)
        .map(([n]) => n)
        .join() === 'Bitcoin'
    )
    if (dh.art === 'damalsheute') {
      for (const z of dh.zeilen) {
        const pz = ((z.werte[1] / z.werte[0] - 1) * 100).toLocaleString('de-DE', {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        })
        pruefe(
          `Zehn Jahre: ${z.name} +${pz} % steht im Text`,
          z.name === 'Bitcoin' || k.text.includes(`+${pz} %`)
        )
      }
    }
    if (st.art === 'abstuerze') {
      const tiefe = st.zeilen.map((z) => rueckgang(z))
      pruefe(
        'Zehn Jahre: Stürze absteigend sortiert',
        tiefe.every((v, i) => i === 0 || v >= tiefe[i - 1])
      )
      pruefe(
        'Zehn Jahre: Bitcoin −83,4 % wie im Titel',
        rueckgang(st.zeilen[0]).toFixed(1) === '-83.4' &&
          st.titel.some((t) => t.text.includes('83,4'))
      )
      /* Gegenprobe: Der Euro (−23,3 %) ist der flachste und fehlt deshalb – fünf Zeilen sind das Höchste. */
      const euro = ZEHN_JAHRE_STURZ.Euro
      pruefe(
        'Zehn Jahre: Euro-Sturz flacher als alle gezeigten',
        (euro.tief[1] / euro.hoch[1] - 1) * 100 > Math.max(...tiefe)
      )
      pruefe(
        'Zehn Jahre: Gold ist der laufende, Tief vor dem Stand',
        st.zeilen
          .filter((z) => z.laufend)
          .map((z) => z.name)
          .join() === 'Gold in $' && ZEHN_JAHRE.Gold[5] > ZEHN_JAHRE_STURZ.Gold.tief[1]
      )
    }
    if (rw.art === 'rangwechsel') {
      const gold = plaetze(rw)[0]
      pruefe(
        'Zehn Jahre: Gold von Platz 6 auf 3',
        rw.reihen[0].name === 'Gold' && gold[0] === 6 && gold.at(-1) === 3,
        gold.join()
      )
      /* Gegenprobe: 2022 war Gold Vierter – „seit 2024“ im Text, nicht „seit 2020“. */
      pruefe(
        'Zehn Jahre: 2022 Platz 4, Text sagt „seit 2024“',
        gold[2] === 4 && k.text.includes('seit 2024 auf dem dritten')
      )
    }
  }
}

/* 04.12.2026: Fallen Aktien, steigt Gold? – Karussell kurszettel, punktraster, ampel. */
{
  const k = karteVom('2026-12-04')
  pruefe('Gold-Mythos: Karte für den 04.12. ist ein Dossier', k?.art === 'dossier')
  if (k?.art === 'dossier') {
    pruefe(
      'Gold-Mythos: keine Beanstandung',
      pruefeZahlenkarte(k).length === 0,
      pruefeZahlenkarte(k).join(' | ')
    )
    pruefe('Gold-Mythos: drei Seiten', zahlenkarteSeiten(k) === 3)
    pruefe(
      'Gold-Mythos: Form anders als am Vortag',
      form(k) !== form(karteVom('2026-12-03')!)
    )
    const t = SP500_SCHWARZE_TAGE
    pruefe(
      'Gold-Mythos: 34 Tage, alle unter −3 %, absteigend sortiert',
      t.length === 34 &&
        t.every((x) => x.sp500 < -3) &&
        t.every((x, i) => i === 0 || x.sp500 >= t[i - 1].sp500)
    )
    const minus = t.filter((x) => x.gold < 0).length
    const plus = t.filter((x) => x.gold > 0).length
    pruefe(
      'Gold-Mythos: 20 im Minus, 13 im Plus, 1 unverändert',
      minus === 20 && plus === 13 && t.length - minus - plus === 1
    )
    const acht = t.slice(0, 8)
    pruefe(
      'Gold-Mythos: an sechs der acht schwärzesten Tage Gold im Minus (Text)',
      acht.filter((x) => x.gold < 0).length === 6 &&
        k.text.includes('fiel Gold sechsmal mit')
    )
    /* Gegenprobe: Bei −2 % statt −3 % kippt das Bild nicht ins Gegenteil, ist aber knapper – die Karte nennt −3 %. */
    const [s1, s2, s3] = k.teile
    if (s2.art === 'punktraster') {
      pruefe(
        'Gold-Mythos: Punkte = Anteile der 34 Tage, gerundet',
        Math.abs(s2.teile[0].punkte - (minus / 34) * 100) < 1 &&
          Math.abs(s2.teile[1].punkte - (plus / 34) * 100) < 1 &&
          s2.teile[0].anzeige === `${minus} Tage`
      )
    }
    if (s1.art === 'kurszettel') {
      pruefe(
        'Gold-Mythos: Seite 1 zeigt die acht schwärzesten, 16.03.2020 zuerst',
        s1.zeilen.length === 8 &&
          s1.zeilen[0].name === '16.03.2020' &&
          s1.zeilen[0].aenderung === -2
      )
    }
    if (s3.art === 'ampel') {
      const gruen = s3.zeilen.filter((z) => z.wert > 0)
      pruefe(
        'Gold-Mythos: Rückschläge – zweimal Plus (2018, 2025), zweimal Minus',
        gruen.map((z) => z.name).join() === 'Gold 2018,Gold 2025' &&
          s3.zeilen.length === 4
      )
      for (const r of SP500_RUECKSCHLAEGE) {
        const sp = (r.sp500[1] / r.sp500[0] - 1) * 100
        pruefe(
          `Gold-Mythos: Rückschlag ${r.hoch.slice(0, 4)} über 15 %`,
          sp < -15,
          sp.toFixed(1)
        )
      }
      /* Gegenprobe: 2018 rechnet Gold bis 21.12. – das steht im Text. */
      pruefe(
        'Gold-Mythos: 2018 bis 21.12. benannt',
        SP500_RUECKSCHLAEGE[0].goldBis === '2018-12-21' &&
          k.text.includes('2018 bis 21.12.')
      )
    }
    pruefe(
      'Gold-Mythos: Beschreibung unter 2.150 Zeichen samt Rechtshinweis',
      (k.text + RECHTSHINWEIS).length < 2150,
      String((k.text + RECHTSHINWEIS).length)
    )
  }
}

/* 05.12.2026: BIP je Einwohner – Deutschland Platz 9. Einseiter, laenderkarte. */
{
  const k = karteVom('2026-12-05')
  pruefe(
    'BIP je Kopf: Karte für den 05.12. ist eine Länderkarte',
    k?.art === 'laenderkarte'
  )
  if (k?.art === 'laenderkarte') {
    pruefe(
      'BIP je Kopf: keine Beanstandung',
      pruefeZahlenkarte(k).length === 0,
      pruefeZahlenkarte(k).join(' | ')
    )
    pruefe(
      'BIP je Kopf: Form anders als am Vortag',
      form(k) !== form(karteVom('2026-12-04')!)
    )
    const rang = Object.entries(BIP_JE_KOPF_KKP_2025).sort((a, b) => b[1] - a[1])
    pruefe(
      'BIP je Kopf: 31 Länder, Deutschland Platz 9',
      rang.length === 31 && rang.findIndex(([l]) => l === 'DEU') === 8
    )
    /* Gegenprobe: Gerundet stehen Deutschland und Belgien beide bei 75 – der Platz kommt aus den ungerundeten Werten. */
    pruefe(
      'BIP je Kopf: Belgien knapp hinter Deutschland (gerundet gleich)',
      k.werte.DEU === k.werte.BEL && BIP_JE_KOPF_KKP_2025.DEU > BIP_JE_KOPF_KKP_2025.BEL
    )
    pruefe(
      'BIP je Kopf: Luxemburg vorn, Bulgarien hinten, gut das 3,5-Fache',
      rang[0][0] === 'LUX' &&
        rang.at(-1)![0] === 'BGR' &&
        rang[0][1] / rang.at(-1)![1] > 3.5 &&
        rang[0][1] / rang.at(-1)![1] < 3.6
    )
    for (const [land, name] of [
      ['LUX', 'Luxemburg'],
      ['IRL', 'Irland'],
      ['DEU', 'Deutschland'],
      ['BGR', 'Bulgarien'],
    ] as const) {
      const z = BIP_JE_KOPF_KKP_2025[land].toLocaleString('de-DE')
      pruefe(`BIP je Kopf: ${name} ${z} $ im Text`, k.text.includes(`${name}: ${z} $`))
    }
  }
}

/* 06.12.2026: Bitcoin Woche für Woche – neunmal rot in Folge. Einseiter, kerzen. */
{
  const k = karteVom('2026-12-06')
  pruefe('Bitcoin-Wochen: Karte für den 06.12. sind Kerzen', k?.art === 'kerzen')
  if (k?.art === 'kerzen') {
    pruefe(
      'Bitcoin-Wochen: keine Beanstandung',
      pruefeZahlenkarte(k).length === 0,
      pruefeZahlenkarte(k).join(' | ')
    )
    pruefe(
      'Bitcoin-Wochen: Form anders als am Vortag',
      form(k) !== form(karteVom('2026-12-05')!)
    )
    /* Gleiche Wochen wie die Hilfsfunktion der Art – die Karte rechnet sie nach, weil der Import einen Zyklus bildet. */
    const ref = wochenkerzen(BITCOIN_TAGE_HERBST.map((p) => ({ d: p.d, c: p.c / 1000 })))
    pruefe(
      'Bitcoin-Wochen: 13 Wochen, Schlüsse wie wochenkerzen()',
      k.kerzen.length === 13 &&
        ref.length === 13 &&
        k.kerzen.every((c, i) => c.zu === ref[i].zu)
    )
    const rot = k.kerzen.map((c) => c.zu < c.auf)
    let folge = 0
    for (let i = rot.length - 1; i >= 0 && rot[i]; i--) folge++
    pruefe('Bitcoin-Wochen: genau neun rote Wochen am Stück', folge === 9, String(folge))
    /* Gegenprobe: Mit der Kerze ab dem ersten Wochenschluss (statt Vorwochenschluss) wäre die Woche ab 12.10. grün – die Folge risse. */
    pruefe(
      'Bitcoin-Wochen: Woche ab 12.10. nach eigener Öffnung grün, nach Vorwoche rot',
      ref[5].zu > ref[5].auf && k.kerzen[5].zu < k.kerzen[5].auf
    )
    const woche = (43018 / 59959 - 1) * 100
    pruefe(
      'Bitcoin-Wochen: diese Woche −28,3 % im Text',
      woche.toFixed(1) === '-28.3' && k.text.includes('28,3 %')
    )
    pruefe(
      'Bitcoin-Wochen: seit 4.10. −50,3 %',
      ((43018 / 86480 - 1) * 100).toFixed(1) === '-50.3' && k.text.includes('50,3 %')
    )
    pruefe(
      'Bitcoin-Wochen: der 06.12. (laufender Tag) fehlt',
      BITCOIN_TAGE_HERBST.at(-1)!.d === '2026-12-05'
    )
  }
}

/* 07.12.2026: Was kostet 1 $ Gewinn? KGV der Großen (SEC 10-K, Kurse 04.12.). Karussell: Schätzfrage (2) + Kreise + Streuung. */
{
  const k = karteVom('2026-12-07')
  pruefe('KGV: Karte für den 07.12. ist ein Dossier', k?.art === 'dossier')
  if (k?.art === 'dossier') {
    pruefe(
      'KGV: keine Beanstandung',
      pruefeZahlenkarte(k).length === 0,
      pruefeZahlenkarte(k).join(' | ')
    )
    pruefe('KGV: Form anders als am Vortag', form(k) !== form(karteVom('2026-12-06')!))
    pruefe(
      'KGV: vier Seiten – Frage, Auflösung, Kreise, Streuung',
      zahlenkarteSeiten(k) === 4 &&
        k.teile[0].art === 'schaetzfrage' &&
        k.teile[1].art === 'kreise' &&
        k.teile[2].art === 'streuung'
    )
    /* Unabhängig von kgv() nachgerechnet: Kurs ÷ Gewinn je Aktie, gerundet über toFixed. */
    const nach = (n: string) => {
      const g = KGV_GROSSE.find((x) => x.name === n)!
      return Number((g.kurs / g.eps).toFixed(1))
    }
    const erwartet: Record<string, number> = {
      Tesla: 380.2,
      Palantir: 282.4,
      'Eli Lilly': 62.1,
      Costco: 53.2,
      Walmart: 46.4,
      Apple: 38.5,
      'Coca-Cola': 31.5,
      Nvidia: 28.3,
      Meta: 26.6,
      Microsoft: 25.1,
      JPMorgan: 15.9,
    }
    for (const [n, w] of Object.entries(erwartet)) {
      pruefe(
        `KGV: ${n} ${w} nachgerechnet und im Text`,
        nach(n) === w && k.text.includes(`${n}: ${String(w).replace('.', ',')}\n`)
      )
    }
    const kr = k.teile[1]
    pruefe(
      'KGV: Kreise absteigend, Wert = nachgerechnetes KGV, Anzeige passt',
      kr.art === 'kreise' &&
        kr.kreise.every(
          (c, i) =>
            c.wert === nach(c.name) &&
            c.anzeige === `${String(c.wert).replace('.', ',')} $` &&
            (i === 0 || kr.kreise[i - 1].wert > c.wert)
        )
    )
    const st = k.teile[2]
    pruefe(
      'KGV: Streuung ohne Tesla und Palantir, Punkte nachgerechnet',
      st.art === 'streuung' &&
        !st.punkte.some((p) => p.name === 'Tesla' || p.name === 'Palantir') &&
        st.punkte.every((p) => {
          const g = KGV_GROSSE.find((x) => x.name === p.name)!
          return (
            p.y === nach(p.name) &&
            p.x === Number(((g.eps / g.epsVorjahr - 1) * 100).toFixed(1))
          )
        })
    )
    const tsla = KGV_GROSSE.find((x) => x.name === 'Tesla')!
    const nvda = KGV_GROSSE.find((x) => x.name === 'Nvidia')!
    const wmt = KGV_GROSSE.find((x) => x.name === 'Walmart')!
    pruefe(
      'KGV: Tesla −47,1 %, Nvidia +66,7 %, Walmart +13,3 % stimmen',
      ((tsla.eps / tsla.epsVorjahr - 1) * 100).toFixed(1) === '-47.1' &&
        ((nvda.eps / nvda.epsVorjahr - 1) * 100).toFixed(1) === '66.7' &&
        ((wmt.eps / wmt.epsVorjahr - 1) * 100).toFixed(1) === '13.3' &&
        k.text.includes('47,1 %') &&
        k.text.includes('66,7 %') &&
        k.text.includes('+13,3 %')
    )
    const q = k.teile[0]
    pruefe(
      'KGV: Antwort der Schätzfrage = Tesla 380,2',
      q.art === 'schaetzfrage' && q.fragen[0].antwort === nach('Tesla')
    )
    pruefe(
      'KGV: „Walmart höher bewertet als Nvidia“ stimmt',
      nach('Walmart') > nach('Nvidia')
    )
    pruefe(
      'KGV: Kein Warum – ausdrücklich gesagt',
      k.text.includes('sagen diese Zahlen nicht')
    )
    /* Gegenprobe: Mit dem Vorjahresgewinn von Apple (7,46 $) wäre das KGV 46,4 statt 38,5 – der Test muss den Unterschied sehen. */
    pruefe(
      'KGV: Gegenprobe – veralteter Apple-Gewinn ergäbe ein anderes KGV',
      Number((345.87 / 7.46).toFixed(1)) !== nach('Apple')
    )
  }
}

/*
  Kurz ab 08.12.2026 (Betreiber 07.12.: „viel zu lang … keine Hook“). Eine
  kurze Karte muss durchgehen, die lange vom 07.12. muss – umdatiert – an
  jeder Stelle beanstandet werden. Sonst sähe die Regel nur aus wie Ruhe.
*/
{
  const lang = {
    ...karteVom('2026-12-07'),
    datum: '2026-12-08',
    freigabe: '2026-12-08',
  } as Zahlenkarte
  const befunde = pruefeZahlenkarte(lang)
  for (const stelle of [
    'Erste Zeile',
    'Text vor den Quellen',
    'Absätze vor den Quellen',
    'Unterzeile',
    'Bilder – höchstens',
  ])
    pruefe(
      `kurz: die Karte vom 07.12. fällt ab 08.12. durch – ${stelle}`,
      befunde.some((b) => b.includes(stelle)),
      befunde.join(' | ')
    )
  pruefe(
    'kurz: am 07.12. selbst gilt die Regel noch nicht',
    pruefeZahlenkarte(karteVom('2026-12-07')!).length === 0
  )
  const kurz = {
    ...karteVom('2026-12-06'),
    datum: '2026-12-08',
    freigabe: '2026-12-08',
    unterzeile: 'Bitcoin, Wochenkerzen, Okt.–Dez. 2026',
    text: 'Bitcoin hat seit Oktober ein Drittel verloren. 📉\n\nJede Kerze ist eine Woche.\n\nQuellen: Yahoo Finance (Tagesschlusskurse); eigene Rechnung',
  } as Zahlenkarte
  const kb = pruefeZahlenkarte(kurz)
  pruefe('kurz: eine kurze Karte geht durch', kb.length === 0, kb.join(' | '))
  const ohneQuelle = pruefeZahlenkarte({
    ...kurz,
    text: 'Bitcoin hat seit Oktober ein Drittel verloren.',
  } as Zahlenkarte)
  pruefe(
    'kurz: ohne Quellenabsatz beanstandet',
    ohneQuelle.some((b) => b.includes('Quellen'))
  )
  const nachgeschoben = pruefeZahlenkarte({
    ...kurz,
    text: kurz.text + '\n\nGerechnet: so und so.',
  } as Zahlenkarte)
  pruefe(
    'kurz: Text nach den Quellen beanstandet',
    nachgeschoben.some((b) => b.includes('Nach den Quellen'))
  )
}

/* 08.12.2026: VW verkauft mehr, Tesla ist mehr wert. Dossier Stapel (Auslieferungen 2025) + Kuchen (Börsenwert 08.12.). */
{
  const k = karteVom('2026-12-08')
  pruefe('Tesla/VW: Karte für den 08.12. ist ein Dossier', k?.art === 'dossier')
  if (k?.art === 'dossier') {
    const bef = pruefeZahlenkarte(k)
    pruefe('Tesla/VW: keine Beanstandung (auch Kürze)', bef.length === 0, bef.join(' | '))
    pruefe(
      'Tesla/VW: Form anders als am Vortag',
      form(k) !== form(karteVom('2026-12-07')!)
    )
    pruefe(
      'Tesla/VW: zwei Seiten – Stapel, Kuchen',
      zahlenkarteSeiten(k) === 2 &&
        k.teile[0].art === 'stapel' &&
        k.teile[1].art === 'kuchen'
    )
    /* Unabhängig nachgerechnet aus den Rohzahlen der Quellen. */
    const vw = 8983900
    const tesla = 1636129
    const wertTesla = 1455089254400
    const wertVw = 34535613769
    pruefe(
      'Tesla/VW: VW 5,5-mal so viele Auslieferungen',
      (vw / tesla).toFixed(1) === '5.5'
    )
    pruefe('Tesla/VW: Tesla 42-mal so viel wert', Math.round(wertTesla / wertVw) === 42)
    pruefe(
      'Tesla/VW: Anteile 97,7 % / 2,3 %',
      ((wertTesla / (wertTesla + wertVw)) * 100).toFixed(1) === '97.7' &&
        ((wertVw / (wertTesla + wertVw)) * 100).toFixed(1) === '2.3'
    )
    pruefe(
      'Tesla/VW: zusammen rund 1.490 Mrd. $',
      Math.round((wertTesla + wertVw) / 1e10) * 10 === 1490
    )
    const st = k.teile[0]
    pruefe(
      'Tesla/VW: Stapel 9 gegen 2 Münzen, Werte aus den Rohzahlen',
      st.art === 'stapel' &&
        st.stapel[0].wert === vw / 1e6 &&
        st.stapel[1].wert === tesla / 1e6 &&
        muenzen(st, st.stapel[0].wert) === 9 &&
        muenzen(st, st.stapel[1].wert) === 2
    )
    const ku = k.teile[1]
    pruefe(
      'Tesla/VW: Kuchen-Werte = Börsenwert in Mrd. $',
      ku.art === 'kuchen' &&
        ku.stuecke[0].wert === Number((wertTesla / 1e9).toFixed(2)) &&
        ku.stuecke[1].wert === Number((wertVw / 1e9).toFixed(2))
    )
    pruefe(
      'Tesla/VW: Zahlen im Text',
      [
        '5,5-mal',
        '42-mal',
        '8,98 Mio.',
        '1,64 Mio.',
        '1.455 Mrd. $',
        '34,5 Mrd. $',
      ].every((t) => k.text.includes(t))
    )
    pruefe(
      'Tesla/VW: Kein Warum – ausdrücklich gesagt',
      k.text.includes('sagen diese Zahlen nicht')
    )
    /* Gegenprobe: Mit Teslas Produktion (1,66 Mio.) statt Auslieferungen wäre es nicht mehr 5,5-mal – der Test sieht den Unterschied. */
    pruefe(
      'Tesla/VW: Gegenprobe – Produktion statt Auslieferung ergäbe 5,4',
      (vw / 1.66e6).toFixed(1) !== '5.5'
    )
    /* Gegenprobe: Ein Haken über 90 Zeichen muss beanstandet werden. */
    const lang = pruefeZahlenkarte({
      ...k,
      text:
        'Volkswagen verkauft fünfeinhalbmal so viele Autos wie Tesla, doch Tesla ist an der Börse 42-mal so viel wert. 🚗' +
        k.text.slice(k.text.indexOf('\n\n')),
    })
    pruefe(
      'Tesla/VW: Gegenprobe – langer Haken beanstandet',
      lang.some((b) => b.includes('Erste Zeile'))
    )
  }
}

/* 09.12.2026: Abgabenkeil – Dein Chef zahlt 1.000 €, bei dir kommen 507 € an. Wasserfall aus OECD Taxing Wages. */
{
  const k = karteVom('2026-12-09')
  pruefe('Abgabenkeil: Karte für den 09.12. ist ein Wasserfall', k?.art === 'wasserfall')
  if (k?.art === 'wasserfall') {
    const bef = pruefeZahlenkarte(k)
    pruefe(
      'Abgabenkeil: keine Beanstandung (auch Kürze)',
      bef.length === 0,
      bef.join(' | ')
    )
    pruefe(
      'Abgabenkeil: Form anders als am Vortag',
      form(k) !== form(karteVom('2026-12-08')!)
    )
    pruefe('Abgabenkeil: ein Einseiter', zahlenkarteSeiten(k) === 1)
    /* Unabhängig nachgerechnet aus den OECD-Prozenten (DEU, 2025, % des Bruttolohns). */
    const an = 21.459701
    const ag = 20.864648
    const st = 17.21738
    const kosten = 100 + ag
    const je = (x: number) => (1000 * x) / kosten
    const netto = je(100 - an - st)
    pruefe(
      'Abgabenkeil: Arbeitgeber 173',
      Math.round(je(ag)) === 173 && k.schritte[0].wert === -173
    )
    pruefe(
      'Abgabenkeil: Arbeitnehmer 178',
      Math.round(je(an)) === 178 && k.schritte[1].wert === -178
    )
    pruefe(
      'Abgabenkeil: Steuer 142',
      Math.round(je(st)) === 142 && k.schritte[2].wert === -142
    )
    pruefe('Abgabenkeil: netto 507', Math.round(netto) === 507)
    pruefe(
      'Abgabenkeil: Keil 49,26 % wie bei der OECD',
      Math.abs(100 - netto / 10 - 49.263147) < 0.001
    )
    pruefe('Abgabenkeil: der Wasserfall endet bei 507', wasserfallEnde(k) === 507)
    /* Netto aus den Euro-Beträgen: 40.902,41 von 66.700,04 brutto. */
    pruefe(
      'Abgabenkeil: Netto-Euro passt zu den Prozenten',
      Math.abs(40902.41 / 66700.04 - (100 - an - st) / 100) < 0.0001
    )
    pruefe(
      'Abgabenkeil: Schweiz 770, USA 700',
      Math.round(1000 - 10 * 22.979) === 770 && Math.round(1000 - 10 * 29.977) === 700
    )
    pruefe('Abgabenkeil: kein Rang behauptet', !/Platz|Rang|zweithöchst/.test(k.text))
  }
}

/* 10.12.2026: Lotto – Jackpot im Schnitt alle 1,34 Mio. Jahre. Balkenliste mit Einheit. */
{
  const k = karteVom('2026-12-10')
  pruefe('Lotto: Karte für den 10.12. ist eine Balkenliste', k?.art === 'balkenliste')
  if (k?.art === 'balkenliste') {
    pruefe(
      'Lotto: keine Beanstandung',
      pruefeZahlenkarte(k).length === 0,
      pruefeZahlenkarte(k).join(' | ')
    )
    pruefe('Lotto: Form anders als am Vortag', form(k) !== form(karteVom('2026-12-09')!))
    const jahre = (n: number) => n / LOTTO_ZIEHUNGEN_JAHR
    pruefe(
      'Lotto: Chancen wie auf lotto.de',
      LOTTO_CHANCE.sechsSuperzahl === 139838160 &&
        LOTTO_CHANCE.sechs === 15537573 &&
        LOTTO_CHANCE.fuenfSuperzahl === 542008 &&
        LOTTO_CHANCE.drei === 63
    )
    pruefe(
      'Lotto: Jackpot 1,34 Mio. Jahre',
      (jahre(LOTTO_CHANCE.sechsSuperzahl) / 1e6).toFixed(2) === '1.34' &&
        k.zeilen[0].anzeige === '1,34 Mio. Jahre' &&
        k.text.startsWith(
          'Im Schnitt wartest du 1,34 Millionen Jahre auf den Lotto-Jackpot.'
        )
    )
    pruefe(
      'Lotto: 6 Richtige 149.400, 5 + Superzahl 5.212 Jahre',
      wertText(k, k.zeilen[1].wert) === '149.400 Jahre' &&
        wertText(k, k.zeilen[2].wert) === '5.212 Jahre'
    )
    pruefe(
      'Lotto: 3 Richtige alle 7 Monate',
      Math.round(jahre(LOTTO_CHANCE.drei) * 12) === 7 &&
        k.zeilen[3].anzeige === '7 Monate'
    )
    const chance2000 = 1 - Math.pow(1 - 1 / LOTTO_CHANCE.sechsSuperzahl, 2000 * 104)
    pruefe(
      'Lotto: vor 2.000 Jahren angefangen – 0,15 %',
      (chance2000 * 100).toFixed(2) === '0.15' &&
        k.satz?.includes('0,15 %') === true &&
        k.text.includes('0,15 %')
    )
    /* Gegenprobe: Mit Einheit darf kein Minus stehen, ohne Einheit keine Anzeige. */
    pruefe(
      'Balkenliste: Minus mit Einheit wird beanstandet',
      balkenliste
        .pruefe({ ...k, zeilen: [...k.zeilen.slice(0, 3), { ...k.zeilen[3], wert: -1 }] })
        .some((f) => f.includes('ab null'))
    )
    pruefe(
      'Balkenliste: Anzeige ohne Einheit wird beanstandet',
      balkenliste.pruefe({ ...k, einheit: undefined }).some((f) => f.includes('anzeige'))
    )
  }
}

console.log(
  failed === 0 ? '\nAlle Prüfungen bestanden.' : `\n${failed} Prüfung(en) fehlgeschlagen.`
)
process.exit(failed === 0 ? 0 : 1)
