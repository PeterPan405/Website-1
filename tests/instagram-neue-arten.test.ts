/**
 * Die neuen Kartenarten (15.11.2026): Jede hat eine Musterkarte in
 * `data/instagram-muster.ts`. Hier wird jede gesetzt, geprüft und ihre Zahlen
 * gegen den Bestand nachgerechnet – und jede Prüfung bekommt etwas vorgelegt,
 * das sie beanstanden **muss** (AGENTS.md: „Eine Absicherung, die nie
 * anschlägt, sieht aus wie Ruhe“).
 */
import { readFileSync } from 'node:fs'

import { musterkarten } from '@/data/instagram-muster'
import { NEUE_ARTEN } from '@/lib/instagram/arten/index'
import { veraenderung } from '@/lib/instagram/arten/damalsheute'
import { muenzen } from '@/lib/instagram/arten/stapel'
import { wertAm } from '@/lib/instagram/arten/zeitkapsel'
import { ampelFarbe } from '@/lib/instagram/arten/ampel'
import { zaehleTage } from '@/lib/instagram/arten/kalender'
import { wochenkerzen } from '@/lib/instagram/arten/kerzen'
import { aufteilen } from '@/lib/instagram/arten/marktkarte'
import { plaetze } from '@/lib/instagram/arten/rangwechsel'
import { minuten } from '@/lib/instagram/arten/weltuhr'
import { PLAETZE } from '@/lib/handelszeiten'
import { wasserfallEnde } from '@/lib/instagram/arten/wasserfall'
import {
  form,
  pruefeZahlenkarte,
  zahlenkarteSeitePng,
  zahlenkarteSeiten,
  type Zahlenkarte,
} from '@/lib/instagram-zahlenkarte'

let failed = 0
function pruefe(was: string, bedingung: boolean, hinweis = ''): void {
  if (bedingung) console.log(`OK   ${was}`)
  else {
    failed++
    console.log(`FEHL ${was}${hinweis ? `\n     ${hinweis}` : ''}`)
  }
}

const logo = readFileSync('public/logo.svg', 'utf8')
/*
  Die Musterkarten stehen auf dem Stand vom 13.11.2026. Der Kursbestand wächst
  jeden Tag; ohne Stichtag rechnete der Test ab dem 17.11. gegen neuere Kurse
  und schlug fehl, obwohl an den Karten nichts falsch war.

  Der Stichtag allein reichte nicht: Am 18.11.2026 dünnte der Kursabruf die
  ältere Geschichte aus (der 15.11.2021 fiel heraus) und trug den 13.11.
  nach – der Bau wurde rot. Die Kurse, aus denen die Muster gerechnet
  wurden, liegen deshalb eingefroren in `tests/daten/`.
*/
const STICHTAG = '2026-11-13'
const roh = Object.fromEntries(
  Object.entries(
    JSON.parse(readFileSync('tests/daten/kurse-muster-2026-11-13.json', 'utf8'))
      .instruments as Record<string, { points: { d: string; c: number }[] }>
  ).map(([k, v]) => [k, { ...v, points: v.points.filter((p) => p.d <= STICHTAG) }])
)
const runde = (v: number, stellen: number) =>
  Math.round(v * 10 ** stellen) / 10 ** stellen

/* Jede angemeldete Art hat eine Musterkarte, und jede Musterkarte ist sauber. */
for (const art of Object.keys(NEUE_ARTEN)) {
  const k = musterkarten.find((m) => m.art === art)
  pruefe(`${art}: Musterkarte vorhanden`, k !== undefined)
  if (!k) continue
  const f = pruefeZahlenkarte(k)
  pruefe(`${art}: keine Beanstandung`, f.length === 0, f.join(' | '))
  pruefe(
    `${art}: form() nennt die Art (beim Dossier die seiner ersten Seite)`,
    form(k) === (k.art === 'dossier' ? k.teile[0].art : art)
  )
  for (let n = 1; n <= zahlenkarteSeiten(k); n++) {
    const png = await zahlenkarteSeitePng(k, logo, n)
    pruefe(`${art}: Seite ${n} ist ein PNG`, png.subarray(1, 4).toString() === 'PNG')
  }
}

function muster<A extends Zahlenkarte['art']>(art: A) {
  return musterkarten.find((m) => m.art === art) as Extract<Zahlenkarte, { art: A }>
}

/* Kurszettel: Veränderung über fünf Handelstage bis zum letzten Kurs. */
{
  const k = muster('kurszettel')
  const symbol: Record<string, string> = {
    AMD: 'amd',
    Dell: 'dell',
    Infineon: 'infineon',
    Micron: 'micron',
    Intel: 'intel',
    Nvidia: 'nvidia',
  }
  for (const z of k.zeilen) {
    const p = roh[symbol[z.name]].points
    const v = runde((p.at(-1)!.c / p.at(-6)!.c - 1) * 100, 1)
    pruefe(`Kurszettel: ${z.name} ${v} %`, v === z.aenderung, `Muster: ${z.aenderung}`)
  }
  const kaputt = { ...k, zeilen: k.zeilen.slice(0, 2) }
  pruefe(
    'Kurszettel: zwei Zeilen werden beanstandet',
    pruefeZahlenkarte(kaputt).some((f) => f.includes('drei bis acht'))
  )
}

/* Punktraster: Anteile der Weltregionen an den Einwohnern, auf ganze Punkte. */
{
  const k = muster('punktraster')
  const laender = JSON.parse(readFileSync('data/snapshots/laender.json', 'utf8'))
    .laender as Record<string, { region?: string; einwohner?: number }>
  const je: Record<string, number> = {}
  for (const l of Object.values(laender))
    if (l.region && l.einwohner) je[l.region] = (je[l.region] ?? 0) + l.einwohner
  const summe = Object.values(je).reduce((s, v) => s + v, 0)
  const name: Record<string, string> = {
    Asien: 'Asia',
    Afrika: 'Africa',
    Amerika: 'Americas',
    Europa: 'Europe',
    Ozeanien: 'Oceania',
  }
  /*
    Auf genau 100 Punkte gebracht: Einzeln gerundet ergäben die Anteile von
    2025 (Asien 58,6, Afrika 18,9, Amerika 12,8, Europa 9,1, Ozeanien 0,6)
    101 – deshalb höchstens einen Punkt Abweichung je Region, Summe 100.
    Seit dem Länderabruf vom 01.12.2026 (Bezugsjahr 2025) brach die
    ganzzahlige Rundung jeden Bau.
  */
  for (const t of k.teile)
    pruefe(
      `Punktraster: ${t.name} ${t.punkte} von 100`,
      Math.abs((je[name[t.name]] / summe) * 100 - t.punkte) < 1
    )
  pruefe(
    'Punktraster: zusammen 100 Punkte',
    k.teile.reduce((s, t) => s + t.punkte, 0) === 100
  )
  const kaputt = {
    ...k,
    teile: [{ ...k.teile[0], punkte: k.teile[0].punkte - 1 }, ...k.teile.slice(1)],
  }
  pruefe(
    'Punktraster: 99 Punkte werden beanstandet',
    pruefeZahlenkarte(kaputt).some((f) => f.includes('genau 100'))
  )
}

/* Kalender: jeder Handelstag des DAX 2026, Veränderung zum Vortag. */
{
  const k = muster('kalender')
  const p = roh.dax.points.filter((x) => x.d >= '2025-12-31')
  const erwartet = p
    .slice(1)
    .map((x, i) => ({ t: x.d, wert: runde((x.c / p[i].c - 1) * 100, 2) }))
  pruefe(
    `Kalender: ${erwartet.length} Handelstage wie im Bestand`,
    JSON.stringify(erwartet) === JSON.stringify(k.tage)
  )
  const { plus, minus } = zaehleTage(k)
  pruefe(
    `Kalender: ${plus} im Plus, ${minus} im Minus`,
    plus + minus <= k.tage.length && plus > 0
  )
  const kaputt = { ...k, tage: k.tage.slice(0, 20) }
  pruefe(
    'Kalender: ein Monat wird beanstandet',
    pruefeZahlenkarte(kaputt).some((f) => f.includes('drei bis zwölf'))
  )
}

/* Tacho: Gold 2026 zwischen Tief und Hoch der Schlusskurse. */
{
  const k = muster('tacho')
  const g = roh.gold.points.filter((x) => x.d >= '2026-01-01')
  const tief = Math.min(...g.map((x) => x.c))
  const hoch = Math.max(...g.map((x) => x.c))
  pruefe(
    'Tacho: Tief, Hoch und letzter Kurs wie im Bestand',
    k.von.wert === tief && k.bis.wert === hoch && k.ist.wert === g.at(-1)!.c
  )
  pruefe(
    'Tacho: „27 % weniger als im Januar“',
    Math.round((1 - k.ist.wert / k.bis.wert) * 100) === 27
  )
  const kaputt = { ...k, ist: { ...k.ist, wert: hoch + 1 } }
  pruefe(
    'Tacho: Wert über dem Hoch wird beanstandet',
    pruefeZahlenkarte(kaputt).some((f) => f.includes('außerhalb'))
  )
}

/* Wasserfall: DAX-Monatsschluss gegen Vormonat, ab Schluss 2025; das Ende ist der letzte Kurs. */
{
  const k = muster('wasserfall')
  const p = roh.dax.points
  const basis = p.filter((x) => x.d < '2026-01-01').at(-1)!
  pruefe('Wasserfall: Start ist der Schluss 2025', k.start.wert === basis.c)
  const monate = new Map<string, number>()
  for (const x of p) if (x.d >= '2026-01') monate.set(x.d.slice(0, 7), x.c)
  let vor = basis.c
  const schritte = [...monate.values()].map((c) => {
    const d = runde(c - vor, 2)
    vor = c
    return d
  })
  pruefe(
    'Wasserfall: jeder Monatsschritt wie im Bestand',
    JSON.stringify(schritte) === JSON.stringify(k.schritte.map((s) => s.wert))
  )
  pruefe(
    'Wasserfall: Ende = letzter Kurs',
    Math.abs(wasserfallEnde(k) - p.at(-1)!.c) < 0.05
  )
  const kaputt = { ...k, boden: 30000 }
  pruefe(
    'Wasserfall: Boden über dem Start wird beanstandet',
    pruefeZahlenkarte(kaputt).some((f) => f.includes('Boden'))
  )
}

/* Geldfluss: Apple, Umsatz und Nettogewinn aus den SEC-Daten. */
{
  const k = muster('geldfluss')
  const f = JSON.parse(readFileSync('data/snapshots/fundamentaldaten.json', 'utf8'))
    .unternehmen.AAPL as { umsatz: number; gewinn: number }
  pruefe(
    'Geldfluss: Umsatz und Gewinn wie bei der SEC',
    k.quelle.wert === f.umsatz && k.ziele[0].wert === f.gewinn
  )
  pruefe(
    'Geldfluss: „gut ein Viertel“',
    f.gewinn / f.umsatz > 0.25 && f.gewinn / f.umsatz < 0.3
  )
  const kaputt = { ...k, ziele: [k.ziele[0], { ...k.ziele[1], wert: 1 }] }
  pruefe(
    'Geldfluss: Teile, die das Ganze verfehlen, werden beanstandet',
    pruefeZahlenkarte(kaputt).some((t) => t.includes('das Ganze'))
  )
}

/* Kreise: Börsenwert = letzter Kurs × Aktienzahl, in Billionen $. */
{
  const k = muster('kreise')
  const fd = JSON.parse(readFileSync('data/snapshots/fundamentaldaten.json', 'utf8'))
    .unternehmen as Record<string, { aktien: number }>
  const zu: Record<string, [string, string]> = {
    Apple: ['apple', 'AAPL'],
    Nvidia: ['nvidia', 'NVDA'],
    Microsoft: ['microsoft', 'MSFT'],
    Alphabet: ['alphabet', 'GOOGL'],
    Amazon: ['amazon', 'AMZN'],
    Meta: ['meta', 'META'],
  }
  for (const kr of k.kreise) {
    const [sym, tick] = zu[kr.name]
    const wert = runde((roh[sym].points.at(-1)!.c * fd[tick].aktien) / 1e12, 3)
    pruefe(`Kreise: ${kr.name} ${wert} Bio. $`, wert === kr.wert)
  }
  const kaputt = { ...k, kreise: [...k.kreise].reverse() }
  pruefe(
    'Kreise: aufsteigende Reihenfolge wird beanstandet',
    pruefeZahlenkarte(kaputt).some((t) => t.includes('absteigend'))
  )
}

/* Ampel: Schuldenquoten 2025 (IWF), Farbe aus der Regel. */
{
  const k = muster('ampel')
  const laender = JSON.parse(readFileSync('data/snapshots/laender.json', 'utf8')).laender
  const code: Record<string, string> = {
    Niederlande: 'NLD',
    Polen: 'POL',
    Deutschland: 'DEU',
    Österreich: 'AUT',
    Spanien: 'ESP',
    Frankreich: 'FRA',
    Italien: 'ITA',
    Griechenland: 'GRC',
  }
  for (const z of k.zeilen) {
    /*
      Zum Jahreswechsel zieht der IWF-Bestand ein Jahr weiter (am 01.01.2027
      auf 2026). Die Musterkarte zeigt 2025 und bleibt dabei richtig – wie
      „ALT“ in `instagram-zahlenkarte.test.ts`. Ein fehlender Wert oder ein
      abweichender für 2025 bleibt rot.
    */
    const q = laender[code[z.name]]?.schuldenquote
    if (q && q.jahr > 2025) {
      console.log(
        `ALT  Ampel: ${z.name} ${z.wert} % – der Bestand zeigt inzwischen ${q.jahr}`
      )
      continue
    }
    pruefe(
      `Ampel: ${z.name} ${z.wert} %`,
      laender[code[z.name]].schuldenquote.wert === z.wert &&
        laender[code[z.name]].schuldenquote.jahr === 2025
    )
  }
  const rot = k.zeilen.filter((z) => ampelFarbe(k, z.wert) === 'rot').length
  pruefe(
    'Ampel: „Vier über 90 %“',
    rot === 4 && k.titel.some((t) => t.text.startsWith('Vier'))
  )
  pruefe(
    'Ampel: 60 % ist noch grün, 60,1 % gelb',
    ampelFarbe(k, 60) === 'gruen' && ampelFarbe(k, 60.1) === 'gelb'
  )
  const kaputt = { ...k, regel: { gruenBis: 90, gelbBis: 60 } }
  pruefe(
    'Ampel: verdrehte Regel wird beanstandet',
    pruefeZahlenkarte(kaputt).some((t) => t.includes('verdreht'))
  )
}

/* Rangwechsel, Streuung, Netz: aus Kursen (markets.json) und SEC-Daten (fundamentaldaten.json). */
{
  const fd = JSON.parse(readFileSync('data/snapshots/fundamentaldaten.json', 'utf8'))
    .unternehmen as Record<
    string,
    {
      umsatz: number
      gewinn: number
      cashflow: number
      eigenkapital: number
      aktien: number
    }
  >
  const zu: Record<string, [string, string]> = {
    Apple: ['apple', 'AAPL'],
    Nvidia: ['nvidia', 'NVDA'],
    Microsoft: ['microsoft', 'MSFT'],
    Alphabet: ['alphabet', 'GOOGL'],
    Amazon: ['amazon', 'AMZN'],
    Meta: ['meta', 'META'],
  }
  const rw = muster('rangwechsel')
  for (const r of rw.reihen) {
    const [sym, tick] = zu[r.name]
    const werte = Array.from({ length: 11 }, (_, m) => {
      const mon = `2026-${String(m + 1).padStart(2, '0')}`
      const c = roh[sym].points.filter((x) => x.d.startsWith(mon)).at(-1)!.c
      return runde((c * fd[tick].aktien) / 1e12, 3)
    })
    pruefe(
      `Rangwechsel: ${r.name} je Monat wie gerechnet`,
      JSON.stringify(werte) === JSON.stringify(r.werte)
    )
  }
  const pl = plaetze(rw)
  pruefe('Rangwechsel: Nvidia im November auf Platz 2', pl[0].at(-1) === 2)
  const gleich = {
    ...rw,
    reihen: rw.reihen.map((r) => ({ ...r, werte: r.werte.map(() => 1) })),
  }
  pruefe(
    'Rangwechsel: Gleichstand wird beanstandet',
    pruefeZahlenkarte(gleich).some((t) => t.includes('Gleichstand'))
  )

  const st = muster('streuung')
  for (const pt of st.punkte) {
    const [sym, tick] = zu[pt.name]
    const p = roh[sym].points
    const kgv = runde((p.at(-1)!.c * fd[tick].aktien) / fd[tick].gewinn, 1)
    const ytd = runde(
      (p.at(-1)!.c / p.filter((x) => x.d < '2026-01-01').at(-1)!.c - 1) * 100,
      1
    )
    pruefe(`Streuung: ${pt.name} KGV ${kgv}, ${ytd} %`, kgv === pt.x && ytd === pt.y)
  }
  pruefe(
    'Streuung: Apple hat das höchste KGV',
    st.punkte.every((p) => p.x <= st.punkte.find((q) => q.name === 'Apple')!.x)
  )
  pruefe(
    'Streuung: falscher Hervorgehobener wird beanstandet',
    pruefeZahlenkarte({ ...st, hervor: 'Tesla' }).some((t) => t.includes('Tesla'))
  )

  const nz = muster('netz')
  const a = fd.AAPL
  const m = fd.MSFT
  const soll: [number, number][] = [
    [runde(a.umsatz / 1e9, 3), runde(m.umsatz / 1e9, 3)],
    [runde(a.gewinn / 1e9, 3), runde(m.gewinn / 1e9, 3)],
    [runde((a.gewinn / a.umsatz) * 100, 1), runde((m.gewinn / m.umsatz) * 100, 1)],
    [runde(a.cashflow / 1e9, 1), runde(m.cashflow / 1e9, 1)],
    [
      runde((a.gewinn / a.eigenkapital) * 100, 1),
      runde((m.gewinn / m.eigenkapital) * 100, 1),
    ],
  ]
  soll.forEach((w, i) =>
    pruefe(
      `Netz: ${nz.achsen[i].name} ${w.join(' / ')}`,
      JSON.stringify(w) === JSON.stringify(nz.achsen[i].werte)
    )
  )
  pruefe(
    'Netz: vier Achsen werden beanstandet',
    pruefeZahlenkarte({ ...nz, achsen: nz.achsen.slice(0, 4) }).some((t) =>
      t.includes('fünf oder sechs')
    )
  )
}

/* Kerzen: Wochenkerzen aus den Tagesschlusskursen von Nvidia. */
{
  const k = muster('kerzen')
  const wochen = wochenkerzen(roh.nvidia.points.filter((x) => x.d >= '2026-07-27'))
  pruefe(
    `Kerzen: ${wochen.length} Wochen wie gerechnet`,
    JSON.stringify(wochen.map(({ auf, zu, hoch, tief }) => ({ auf, zu, hoch, tief }))) ===
      JSON.stringify(k.kerzen.map(({ auf, zu, hoch, tief }) => ({ auf, zu, hoch, tief })))
  )
  pruefe(
    'Kerzen: die markierte Woche ist die vom 9.11.',
    k.kerzen[k.marke!.bei].name === '9.11.'
  )
  const kaputt = { ...k, kerzen: [{ ...k.kerzen[0], hoch: 1 }, ...k.kerzen.slice(1)] }
  pruefe(
    'Kerzen: Docht unter dem Körper wird beanstandet',
    pruefeZahlenkarte(kaputt).some((t) => t.includes('Docht'))
  )
}

/* Marktkarte: Börsenwert und Veränderung 6.11. → 13.11.2026, Flächen proportional. */
{
  const k = muster('marktkarte')
  const fd = JSON.parse(readFileSync('data/snapshots/fundamentaldaten.json', 'utf8'))
    .unternehmen as Record<string, { aktien: number }>
  const zu: Record<string, [string, string]> = {
    Apple: ['apple', 'AAPL'],
    Nvidia: ['nvidia', 'NVDA'],
    Microsoft: ['microsoft', 'MSFT'],
    Alphabet: ['alphabet', 'GOOGL'],
    Amazon: ['amazon', 'AMZN'],
    Broadcom: ['broadcom', 'AVGO'],
    Tesla: ['tesla', 'TSLA'],
    'Eli Lilly': ['eli-lilly', 'LLY'],
    Walmart: ['walmart', 'WMT'],
    JPMorgan: ['jpmorgan', 'JPM'],
    Mastercard: ['mastercard', 'MA'],
    Oracle: ['oracle', 'ORCL'],
  }
  const kurs = (sym: string, tag: string) =>
    roh[sym].points.filter((p) => p.d <= tag).at(-1)!
  for (const f of k.felder) {
    const [sym, tick] = zu[f.name]
    const jetzt = kurs(sym, '2026-11-13')
    const vorher = kurs(sym, '2026-11-06')
    pruefe(
      `Marktkarte: ${f.name} Kurse vom 13.11. und 6.11.`,
      jetzt.d === '2026-11-13' && vorher.d === '2026-11-06'
    )
    pruefe(
      `Marktkarte: ${f.name} ${f.gewicht} Bio. $`,
      runde((jetzt.c * fd[tick].aktien) / 1e12, 3) === f.gewicht
    )
    pruefe(
      `Marktkarte: ${f.name} ${f.aenderung} %`,
      runde((jetzt.c / vorher.c - 1) * 100, 1) === f.aenderung
    )
  }
  const r = { x: 0, y: 0, b: 900, h: 700 }
  const teile = aufteilen(
    k.felder.map((f) => f.gewicht),
    r
  )
  const summe = k.felder.reduce((s, f) => s + f.gewicht, 0)
  pruefe(
    'Marktkarte: jede Fläche entspricht ihrem Anteil',
    teile.every(
      (t, i) => Math.abs((t.b * t.h) / (r.b * r.h) - k.felder[i].gewicht / summe) < 1e-9
    )
  )
  pruefe(
    'Marktkarte: alle Kacheln liegen in der Fläche',
    teile.every(
      (t) =>
        t.x >= -1e-9 && t.y >= -1e-9 && t.x + t.b <= 900 + 1e-6 && t.y + t.h <= 700 + 1e-6
    )
  )
  const kaputt = { ...k, felder: [...k.felder].reverse() }
  pruefe(
    'Marktkarte: aufsteigende Reihenfolge wird beanstandet',
    pruefeZahlenkarte(kaputt).some((t) => t.includes('absteigend'))
  )
}

/* Länderkarte: Arbeitslosenquote 2025 je Land, wie in laender.json. */
{
  const k = muster('laenderkarte')
  const laender = JSON.parse(readFileSync('data/snapshots/laender.json', 'utf8')).laender
  for (const [iso, v] of Object.entries(k.werte))
    pruefe(
      `Länderkarte: ${iso} ${v} %`,
      laender[iso].arbeitslosenquote.wert === v &&
        laender[iso].arbeitslosenquote.jahr === 2025
    )
  const hoechstes = Object.entries(k.werte).sort((a, b) => b[1] - a[1])[0][0]
  pruefe('Länderkarte: „Spanien vorn“ stimmt', hoechstes === 'ESP')
  pruefe(
    'Länderkarte: unbekanntes Land wird beanstandet',
    pruefeZahlenkarte({ ...k, werte: { ...k.werte, XYZ: 1 } }).some((t) =>
      t.includes('Raster')
    )
  )
}

/* Weltuhr: Handelszeiten aus lib/handelszeiten.ts, umgerechnet für den 16.11.2026. */
{
  const k = muster('weltuhr')
  const platz = {
    Xetra: PLAETZE.xetra,
    'New York': PLAETZE.newYork,
    Tokio: PLAETZE.tokio,
    Hongkong: PLAETZE.hongkong,
  }
  const berlin = (zone: string, minuten: number) => {
    /* Ortszeit am 16.11.2026 → Berliner Wanduhr, über die Versätze beider Zonen. */
    const versatz = (z: string) => {
      const teile = new Intl.DateTimeFormat('en-US', {
        timeZone: z,
        timeZoneName: 'longOffset',
      }).formatToParts(new Date('2026-11-16T12:00:00Z'))
      const m = teile
        .find((t) => t.type === 'timeZoneName')!
        .value.match(/GMT([+-]\d\d):(\d\d)/)
      return m ? Number(m[1]) * 60 + Math.sign(Number(m[1])) * Number(m[2]) : 0
    }
    const v =
      (((minuten - versatz(zone) + versatz('Europe/Berlin')) % 1440) + 1440) % 1440
    return `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`
  }
  for (const b of k.boersen) {
    const p = platz[b.name as keyof typeof platz]
    pruefe(
      `Weltuhr: ${b.name} ${b.von}–${b.bis}`,
      berlin(p.zone, p.von) === b.von && berlin(p.zone, p.bis) === b.bis,
      `${berlin(p.zone, p.von)}–${berlin(p.zone, p.bis)}`
    )
  }
  const frueheste = [...k.boersen].sort((a, b) => minuten(a.von) - minuten(b.von))[0].name
  pruefe('Weltuhr: „Tokio zuerst“ stimmt', frueheste === 'Tokio')
  pruefe(
    'Weltuhr: kaputte Uhrzeit wird beanstandet',
    pruefeZahlenkarte({
      ...k,
      boersen: [{ ...k.boersen[0], von: '9 Uhr' }, ...k.boersen.slice(1)],
    }).some((t) => t.includes('HH:MM'))
  )
}

/* Schätzfrage: Einwohner und Arbeitslosenquote 2025 aus laender.json. */
{
  const k = muster('schaetzfrage')
  const laender = JSON.parse(readFileSync('data/snapshots/laender.json', 'utf8')).laender
  pruefe(
    'Schätzfrage: Indien 1.463,87 Mio. Einwohner',
    runde(laender.IND.einwohner / 1e6, 2) === k.fragen[0].antwort
  )
  pruefe(
    'Schätzfrage: Indien vor China',
    laender.IND.einwohner > laender.CHN.einwohner &&
      runde(laender.CHN.einwohner / 1e9, 2) === 1.41
  )
  pruefe(
    'Schätzfrage: Spanien 10,4 %, Deutschland 3,7 %',
    laender.ESP.arbeitslosenquote.wert === k.fragen[1].antwort &&
      laender.DEU.arbeitslosenquote.wert === 3.7
  )
  const eu =
    'AUT BEL BGR HRV CYP CZE DNK EST FIN FRA DEU GRC HUN IRL ITA LVA LTU LUX MLT NLD POL PRT ROU SVK SVN ESP SWE'.split(
      ' '
    )
  pruefe(
    'Schätzfrage: „die höchste der EU“ stimmt (alle 27)',
    eu.every(
      (i) => laender[i].arbeitslosenquote.wert <= laender.ESP.arbeitslosenquote.wert
    )
  )
  pruefe(
    'Schätzfrage: Antwort außerhalb der Skala wird beanstandet',
    pruefeZahlenkarte({ ...k, fragen: [{ ...k.fragen[0], antwort: 5000 }] }).some((t) =>
      t.includes('außerhalb')
    )
  )
  pruefe('Schätzfrage: zwei Seiten je Frage', zahlenkarteSeiten(k) === 4)
}

/* Damals und heute: Schlusskurse am 15.11.2021 und 13.11.2026. */
{
  const k = muster('damalsheute')
  const sym: Record<string, string> = {
    DAX: 'dax',
    Gold: 'gold',
    'S&P 500': 'sp500',
    Apple: 'apple',
    Nvidia: 'nvidia',
  }
  for (const z of k.zeilen) {
    const am = (d: string) => roh[sym[z.name]].points.find((p) => p.d === d)?.c
    pruefe(
      `Damals/heute: ${z.name} ${z.werte.join(' → ')}`,
      am('2021-11-15') === z.werte[0] && am('2026-11-13') === z.werte[1]
    )
  }
  const nv = k.zeilen.find((z) => z.name === 'Nvidia')!
  pruefe('Damals/heute: „Nvidia mehr als 5-mal“ stimmt', nv.werte[1] / nv.werte[0] > 5)
  pruefe(
    'Damals/heute: Nvidia hat den größten Anstieg',
    k.zeilen.every((z) => veraenderung(z) <= veraenderung(nv))
  )
  pruefe(
    'Damals/heute: Wert null wird beanstandet',
    pruefeZahlenkarte({
      ...k,
      zeilen: [
        { ...k.zeilen[0], werte: [0, 1] as [number, number] },
        ...k.zeilen.slice(1),
      ],
    }).some((t) => t.includes('positiv'))
  )
}

/* Münzstapel: Umsatz (SEC) und Münzzahl. */
{
  const k = muster('stapel')
  const fd = JSON.parse(readFileSync('data/snapshots/fundamentaldaten.json', 'utf8'))
    .unternehmen as Record<string, { umsatz: number }>
  const tick: Record<string, string> = {
    Amazon: 'AMZN',
    Walmart: 'WMT',
    Apple: 'AAPL',
    Alphabet: 'GOOGL',
    Microsoft: 'MSFT',
  }
  for (const s of k.stapel)
    pruefe(
      `Stapel: ${s.name} ${s.wert} Mrd. $`,
      runde(fd[tick[s.name]].umsatz / 1e9, 3) === s.wert
    )
  pruefe(
    'Stapel: Münzen 14, 14, 8, 7, 6',
    k.stapel.map((s) => muenzen(k, s.wert)).join() === '14,14,8,7,6'
  )
  pruefe(
    'Stapel: „Amazon knapp vorn“ stimmt',
    k.stapel[0].wert > k.stapel[1].wert && k.stapel[0].wert / k.stapel[1].wert < 1.05
  )
  pruefe(
    'Stapel: zu kleine Einheit wird beanstandet',
    pruefeZahlenkarte({ ...k, einheit: 1 }).some((t) => t.includes('höchstens 30'))
  )
}

/* Stammbaum: Klassen nach Börsenwert aus der Marktkarte. */
{
  const k = muster('stammbaum')
  const markt = muster('marktkarte')
  const klasse = (w: number) => (w > 3 ? 0 : w >= 1 ? 1 : 2)
  for (const f of markt.felder)
    pruefe(
      `Stammbaum: ${f.name} in „${k.aeste[klasse(f.gewicht)].name}“`,
      k.aeste[klasse(f.gewicht)].blaetter.some((b) => b.name === f.name)
    )
  pruefe(
    'Stammbaum: zwölf Blätter, „Vier über 3 Billionen“',
    k.aeste.flatMap((a) => a.blaetter).length === 12 && k.aeste[0].blaetter.length === 4
  )
  pruefe(
    'Stammbaum: leerer Ast wird beanstandet',
    pruefeZahlenkarte({ ...k, aeste: [...k.aeste, { name: 'leer', blaetter: [] }] }).some(
      (t) => t.includes('keine Blätter')
    )
  )
}

/* Zeitkapsel: Bitcoin, Reihe aus markets.json. */
{
  const k = muster('zeitkapsel')
  const btc = new Map(roh.bitcoin.points.map((p) => [p.d, p.c]))
  pruefe(
    'Zeitkapsel: jeder Punkt der Reihe steht so in markets.json',
    k.reihe.every(([d, v]) => btc.get(d) === v)
  )
  pruefe(
    'Zeitkapsel: Stichtag 14.11.2022 bei 16.618 $',
    wertAm(k, '2022-11-14') === 16618
  )
  pruefe(
    'Zeitkapsel: fehlender Stichtag wird beanstandet',
    pruefeZahlenkarte({ ...k, stichtage: [...k.stichtage, '2030-01-01'] }).some((t) =>
      t.includes('nicht in der Reihe')
    )
  )
  pruefe('Zeitkapsel: eine Seite je Stichtag', zahlenkarteSeiten(k) === 6)
}

console.log(
  failed === 0 ? '\nAlle Prüfungen bestanden.' : `\n${failed} Prüfung(en) fehlgeschlagen.`
)
process.exit(failed === 0 ? 0 : 1)
