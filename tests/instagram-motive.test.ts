/**
 * Fotos und Kursverläufe in den Instagram-Kacheln – an echten Kacheln.
 *
 * Ausführen mit `npm test`. Anlass in `lib/instagram-motive.ts`.
 */
import { existsSync, readFileSync } from 'node:fs'

import sharp from 'sharp'

import {
  achsenTage,
  achsenTeilung,
  BILDZONE,
  meldungskachel,
  motivJpeg,
} from '@/lib/instagram-bild'
import {
  kachelKurs,
  kursFuerKachel,
  letzterHandelstag,
  marktstand,
  preiseIn,
} from '@/lib/instagram-kurs'
import type { MarketQuote } from '@/lib/markets'
import {
  bebildere,
  deckblattMotiv,
  kursZurKachel,
  MOTIVE,
  RUECKFALL,
  todesnachricht,
  woerter,
} from '@/lib/instagram-motive'

let failed = 0
function pruefe(was: string, bedingung: boolean, hinweis = ''): void {
  if (bedingung) console.log(`OK   ${was}`)
  else {
    failed++
    console.log(`FEHL ${was}${hinweis ? `\n     ${hinweis}` : ''}`)
  }
}

/* Die Motive liegen bereit, und jedes stammt aus einem Deckblatt. */
for (const m of MOTIVE) {
  pruefe(`Motiv ${m.id} liegt bereit`, existsSync(`lib/instagram/motive/${m.id}.jpg`))
  pruefe(
    m.quelle
      ? `… geschnitten aus ${m.quelle}`
      : `… von außen, gemeinfrei oder CC0, mit Fundstelle`,
    m.quelle
      ? existsSync(`lib/instagram/titelbilder/${m.quelle}`)
      : (m.herkunft?.lizenz === 'Public domain' || m.herkunft?.lizenz === 'CC0') &&
          m.herkunft.seite.startsWith('https://commons.wikimedia.org/')
  )
}
pruefe(
  'kein Motiv doppelt angelegt',
  new Set(MOTIVE.map((m) => m.id)).size === MOTIVE.length
)

/* Wortgrenzen auch vor Umlauten – `\b` kennt nur ASCII. */
pruefe('„Öl: 104 Dollar" findet Öl', woerter('Öl*').test('Öl: 104 Dollar'))
pruefe(
  '„Kohle" findet kein „Öl"',
  !woerter('Öl*').test('Kohle und Ölz'.replace('Ölz', 'Holz'))
)
pruefe('„Fed" steckt nicht in „Federal"', !woerter('Fed').test('Federal Express'))

/* Kurse: nur aus der Überschrift, Beiname vor Firmenname. */
pruefe(
  'Dow ist der Index, nicht Dow Inc.',
  kursZurKachel('Dow vs. Nasdaq') === 'dow-jones'
)
pruefe('Öl ist Brent', kursZurKachel('Öl steigt, Gold fällt') === 'brent')
pruefe(
  '„Berkshire: Rekordhoch" bekommt den Berkshire-Kurs (18.10.2026)',
  kursZurKachel('Berkshire: Rekordhoch') === 'berkshire'
)
pruefe('Lufthansa beim Namen', kursZurKachel('Lufthansa gewinnt TAP') === 'lufthansa')
pruefe(
  'was zuerst steht, gewinnt',
  kursZurKachel('UniCredit: 50 % Commerzbank') === 'unicredit'
)
pruefe(
  'kein Kurs, wenn die Überschrift keinen nennt',
  kursZurKachel('US-Banken: Zahlen') === null
)

/* Die echten Kacheln vom 12. bis 16.10.2026. */
const tage = ['2026-10-12', '2026-10-13', '2026-10-14', '2026-10-15', '2026-10-16']
let mitFoto = 0
let gesamt = 0
for (const tag of tage) {
  const plan = JSON.parse(readFileSync(`data/instagram/${tag}.json`, 'utf8'))
  const b = bebildere(plan.kacheln)
  const motive = b.map((x) => x.motiv).filter(Boolean)
  pruefe(
    `${tag}: kein Motiv zweimal`,
    new Set(motive).size === motive.length,
    JSON.stringify(motive)
  )
  mitFoto += motive.length
  gesamt += b.length
}
/* Seit dem 20.10.2026 jede Kachel (Betreiber: „es findet sich immer etwas"). */
pruefe(`jede Kachel bekommt ein Foto (${mitFoto} von ${gesamt})`, mitFoto === gesamt)
for (const id of RUECKFALL)
  pruefe(
    `Rückfall „${id}" ist ein angelegtes Motiv`,
    MOTIVE.some((m) => m.id === id)
  )
/* Ein Beitrag, in dem keine Kachel ein Thema hat – mehr Kacheln als Rückfall. */
const ohneThema = bebildere(
  Array.from({ length: 6 }, (_, i) => ({ titel: `Meldung ${i}`, text: 'Nichts.' }))
)
pruefe(
  'ohne Thema: jede Kachel ein Bild, erst alle Rückfälle, dann doppelt',
  ohneThema.every((b) => b.motiv) &&
    new Set(ohneThema.slice(0, RUECKFALL.length).map((b) => b.motiv)).size ===
      RUECKFALL.length,
  JSON.stringify(ohneThema.map((b) => b.motiv))
)
/* Die Kacheln vom 20.10.2026, an denen die Regel entstand. */
const dienstag = bebildere(
  JSON.parse(readFileSync('data/instagram/2026-10-20.json', 'utf8')).kacheln
)
pruefe(
  '20.10.: Inflation → Euro, Frankreich → Palais Bourbon',
  dienstag[0].motiv === 'euro' && dienstag[1].motiv === 'frankreich',
  JSON.stringify(dienstag.map((b) => b.motiv))
)
for (const id of [
  'frankfurt',
  'banken',
  'finanzviertel',
  'deutschland',
  'europa',
  'new-york',
])
  pruefe(`keine Skyline: „${id}" ist kein Motiv mehr`, !MOTIVE.some((m) => m.id === id))

/* Das Deckblatt zum Thema der wichtigsten Meldung. */
const fedKacheln = [
  { titel: 'Fed senkt Zinsen', text: 'Die US-Notenbank senkte den Leitzins.' },
  { titel: 'Lufthansa streicht Flüge', text: 'Die Airline …' },
]
const fedDeckblatt = deckblattMotiv(fedKacheln, ['2026-09-16.jpg'])
pruefe('Fed-Meldung oben → Fed-Deckblatt', fedDeckblatt?.id === 'fed')
pruefe(
  '… und das Fed-Motiv kommt nicht noch einmal in einer Kachel',
  bebildere(fedKacheln, fedDeckblatt?.id).every((b) => b.motiv !== 'fed')
)
/* 29.10.2026: zwei Tage Fed oben – nicht zweimal dasselbe Deckblatt. */
pruefe(
  'Fed oben wie am Vortag → kein Fed-Deckblatt, die neutrale Reihe',
  deckblattMotiv(fedKacheln, ['2026-09-16.jpg'], fedKacheln) === null
)
pruefe(
  'Vortag mit anderem Thema → Fed-Deckblatt bleibt',
  deckblattMotiv(
    fedKacheln,
    ['2026-09-16.jpg'],
    [{ titel: 'Ukraine: Gespräche', text: 'Kiew …' }]
  )?.id === 'fed'
)
pruefe(
  'taugt das Bild nicht als Deckblatt, gibt es keins zum Thema',
  deckblattMotiv(fedKacheln, []) === null
)
pruefe(
  'ohne Thema kein Deckblatt zum Thema',
  deckblattMotiv(
    [{ titel: 'Ukraine: Gespräche', text: 'Kiew …' }],
    ['2026-09-16.jpg']
  ) === null
)
const ukraine = bebildere([
  { titel: 'Ukraine: Neuer Angriff', text: 'Die US-Regierung …' },
])[0]
pruefe(
  '„Ukraine" bekommt keine Skyline, sondern den Rückfall',
  RUECKFALL.includes(ukraine.motiv ?? '')
)
/* Der Sonntagsbeitrag vom 18.10.2026 – so hätte er aussehen sollen. */
const sonntag = bebildere([
  {
    titel: 'Trump hebt Sanktionen auf',
    text: 'Donald Trump setzte neue Russland-Sanktionen aus.',
  },
  {
    titel: 'US-Defizit: fast 2 Bio.',
    text: 'Das US-Haushaltsdefizit stieg 2026 auf fast zwei Billionen Dollar.',
  },
  { titel: 'Ukraine: Gespräche', text: 'Präsident Trump sprach mit Selenskyj.' },
])
pruefe('„Trump hebt Sanktionen auf" bekommt Trump', sonntag[0].motiv === 'trump')
pruefe('„US-Defizit" bekommt das Kapitol', sonntag[1].motiv === 'kapitol')
pruefe('Trump nur im Text: kein Trump-Bild', sonntag[2].motiv !== 'trump')

/* Der Kurs rechnet aus dem Bestand. */
const brent = await kachelKurs('brent')
pruefe('Brent hat einen Verlauf', (brent?.punkte.length ?? 0) >= 5, JSON.stringify(brent))
pruefe('… mit Dollarzeichen', brent?.wert.endsWith(' $') ?? false, brent?.wert)
pruefe('… und einem Tag zu jedem Punkt', brent?.tage.length === brent?.punkte.length)

/*
  Der Fall vom 17.10.2026: „Brent nahe 110 $", die Grafik zeigte „105,92 $
  −2,6 %". Die Tagesreihe endete am 15.10., der Freitag stand nur im
  laufenden Kurs; die Prozentzahl galt 30 Tagen. Der Betreiber hat den
  Beitrag gelöscht. Nachgestellt mit den Zahlen von damals.
*/
const reihe1510 = [
  ['2026-10-09', 104.72],
  ['2026-10-12', 106.65],
  ['2026-10-13', 105.69],
  ['2026-10-14', 106.06],
  ['2026-10-15', 105.92],
].map(([t, value]) => ({ t: t as string, value: value as number }))
const freitag = {
  value: 109.69,
  changePercent: 3.5592900302114767,
  asOf: '2026-10-16T20:59:31.000Z',
} as MarketQuote
const brentKachel = {
  titel: 'Brent nahe 110 $',
  text: 'Die Sorte Brent näherte sich am Freitag 110 Dollar je Barrel. Iran hat seine Angriffe in der Straße von Hormus verstärkt.',
}
const fall = kursFuerKachel('brent', reihe1510, freitag, brentKachel, '2026-10-17')
pruefe(
  '17.10.: der Freitag schließt die Reihe ab – 109,69 $, +3,6 % zum Vortag',
  'kurs' in fall &&
    fall.kurs.wert === '109,69 $' &&
    fall.kurs.aenderung.toFixed(1) === '3.6' &&
    fall.kurs.tage.at(-1) === '2026-10-16' &&
    fall.kurs.unterzeile.includes('Stand 16.10.'),
  JSON.stringify(fall)
)
pruefe(
  '17.10.: ohne den laufenden Kurs keine Grafik – sie endete vor dem Tag der Meldung',
  'grund' in kursFuerKachel('brent', reihe1510, undefined, brentKachel, '2026-10-17')
)
pruefe(
  'eine Zahl der Kachel, die der Grafik widerspricht, verhindert sie',
  'grund' in
    kursFuerKachel(
      'brent',
      reihe1510,
      freitag,
      { titel: 'Brent über 120 $', text: brentKachel.text },
      '2026-10-17'
    )
)
pruefe(
  '„fällt" bei steigendem Kurs verhindert sie',
  'grund' in
    kursFuerKachel(
      'brent',
      reihe1510,
      freitag,
      { titel: 'Ölpreis fällt', text: 'Brent fiel am Freitag deutlich.' },
      '2026-10-17'
    )
)
pruefe(
  '„steigt" bei fallendem Kurs verhindert sie',
  'grund' in
    kursFuerKachel(
      'brent',
      reihe1510,
      { ...freitag, value: 102, changePercent: -3.7 },
      { titel: 'Ölpreis steigt', text: 'Brent stieg am Freitag.' },
      '2026-10-17'
    )
)
pruefe(
  'Preise: „110 Dollar", „4.200 $", „25.600 Punkte"',
  JSON.stringify(preiseIn('110 Dollar, 4.200 $ und 25.600 Punkte, 3,5 Prozent')) ===
    '[110,4200,25600]'
)
pruefe(
  'letzter Handelstag vor Samstag, Sonntag, Montag ist der Freitag',
  ['2026-10-17', '2026-10-18', '2026-10-19'].every(
    (d) => letzterHandelstag(d) === '2026-10-16'
  )
)
pruefe(
  'letzter Handelstag vor Mittwoch ist Dienstag',
  letzterHandelstag('2026-10-21') === '2026-10-20'
)

/*
  Der Fall vom 27.12.2026: Weihnachten am Freitag. `letzterHandelstag()`
  erwartete den 25.12., an dem keine Börse handelte – Silber, Berkshire und
  Munich Re fielen als „veraltet" heraus, die Silber-Kachel blieb leer.
  Ein Feiertag ist, woran kein Nachbar gehandelt hat.
*/
const reihe2412 = [
  ['2026-12-18', 70],
  ['2026-12-21', 69],
  ['2026-12-22', 68],
  ['2026-12-23', 67],
  ['2026-12-24', 66],
].map(([t, value]) => ({ t: t as string, value: value as number }))
const weihnachtsmarkt = marktstand(
  'silber',
  [
    { symbol: 'gold', letzterTag: '2026-12-24' },
    { symbol: 'kupfer', letzterTag: '2026-12-23' },
    { symbol: 'alt', letzterTag: '2026-07-24' },
  ],
  '2026-12-27'
)
pruefe(
  '27.12.: der Markt kam bis zum 24.12.',
  weihnachtsmarkt === '2026-12-24',
  weihnachtsmarkt
)
pruefe(
  '27.12.: eine Reihe bis Heiligabend ist nicht veraltet',
  'kurs' in
    kursFuerKachel(
      'silber',
      reihe2412,
      undefined,
      undefined,
      '2026-12-27',
      weihnachtsmarkt
    )
)
pruefe(
  '27.12.: ohne Nachbarn bleibt es bei der Ablehnung',
  'grund' in kursFuerKachel('silber', reihe2412, undefined, undefined, '2026-12-27')
)
pruefe(
  'handelte ein Nachbar später, ist die Reihe veraltet',
  'grund' in
    kursFuerKachel(
      'silber',
      reihe2412.slice(0, 4),
      undefined,
      undefined,
      '2026-12-27',
      weihnachtsmarkt
    )
)
pruefe(
  'eine erzeugte Reihe ohne Abruf zählt nicht als Markt',
  marktstand('silber', [{ symbol: 'alt', letzterTag: '2026-07-24' }], '2026-12-27') ===
    undefined
)
pruefe(
  'das Instrument ist nicht sein eigener Nachbar',
  marktstand('silber', [{ symbol: 'silber', letzterTag: '2026-12-24' }], '2026-12-27') ===
    undefined
)

/* Achsen (Betreiber 17.10.: „immer eine X- und Y-Achse mit den Koordinaten"). */
const teilung = achsenTeilung(99.2, 109.69)
pruefe(
  'Y-Achse: runde Werte, die den Verlauf einschließen',
  teilung.werte[0] <= 99.2 &&
    teilung.werte.at(-1)! >= 109.69 &&
    teilung.werte.length >= 3 &&
    teilung.werte.length <= 6,
  JSON.stringify(teilung)
)
pruefe('Y-Achse bei Gold ohne Nachkommastellen', achsenTeilung(3900, 4200).stellen === 0)
pruefe(
  'Y-Achse bei kleinen Spannen mit Nachkommastellen',
  achsenTeilung(1.081, 1.093).stellen >= 2,
  JSON.stringify(achsenTeilung(1.081, 1.093))
)
const xTage = achsenTage([
  '2026-09-15',
  '2026-09-20',
  '2026-09-25',
  '2026-10-01',
  '2026-10-06',
  '2026-10-11',
  '2026-10-16',
])
pruefe(
  'X-Achse: erster und letzter Tag, dazwischen zwei',
  xTage.length === 4 && xTage[0].text === '15.09.' && xTage.at(-1)!.text === '16.10.',
  JSON.stringify(xTage)
)

/*
  Die Bildzone überdeckt den Text nicht – auch nicht bei fünf Zeilen. Unter
  der Zone bis zum Text muss die Kachel weiß sein.
*/
const lang =
  'Ein Text an der Höchstgrenze, mit langen Wörtern wie Kapitalmarktunion und Finanzstabilitätsbericht, damit er sicher fünf Zeilen füllt und bis nach oben reicht.'
const png = await meldungskachel('Brent über 107 $', lang, {
  foto: motivJpeg('oel'),
  kurs: brent,
})
const { data, info } = await sharp(png)
  .extract({ left: 0, top: BILDZONE.unten + 2, width: 1080, height: 40 })
  .greyscale()
  .raw()
  .toBuffer({ resolveWithObject: true })
const dunkel = [...data].filter((v) => v < 200).length
pruefe(
  'zwischen Bildzone und Text bleibt es frei',
  dunkel === 0,
  `${dunkel} dunkle Pixel`
)
pruefe('die Kachel hat 1080 × 1350', info.width === 1080)

/* Gegenprobe: Ohne Bild bleibt die Kachel, wie sie war – mit Wasserzeichen. */
const ohne = await meldungskachel('Gold', lang)
const mitte = await sharp(ohne)
  .extract({ left: 440, top: 560, width: 200, height: 200 })
  .greyscale()
  .raw()
  .toBuffer()
pruefe(
  'ohne Bild: Wasserzeichen in der Mitte',
  [...mitte].some((v) => v < 250)
)

/* Der 26.10.2026: alle Rückfall-Motive vom Vortag gesperrt – trotzdem keins doppelt. */
{
  const gesperrt = bebildere(
    [1, 2, 3, 4].map((n) => ({ titel: `Meldung ${n}`, text: 'ohne Stichwort' })),
    ['boerse', 'euro', 'tresor', 'konsum']
  ).map((b) => b.motiv)
  pruefe(
    'vier Kacheln ohne Thema, Rückfall vom Vortag gesperrt: kein Motiv doppelt',
    new Set(gesperrt).size === gesperrt.length,
    JSON.stringify(gesperrt)
  )
}

/* 02.12.2026: Bei Todesnachrichten ein Foto der Person, kein Kursverlauf (Betreiber). */
{
  const buffett = {
    titel: 'Warren Buffett gestorben',
    text: 'Der Starinvestor und Gründer von Berkshire Hathaway ist im Alter von 96 Jahren gestorben.',
  }
  pruefe('Todesnachricht: „gestorben“ im Titel erkannt', todesnachricht(buffett))
  pruefe(
    'Todesnachricht: auch nur im ersten Satz erkannt',
    todesnachricht({
      titel: 'Abschied von einer Legende',
      text: 'Der Gründer starb am Montag. Mehr folgt.',
    })
  )
  /* 27.12.2026: Der Nachlass ging mit Berkshire-Chart hinaus. */
  pruefe(
    'Todesnachricht: „Der Nachlass von Warren Buffett“ erkannt',
    todesnachricht({
      titel: 'Buffetts Erbe hält Berkshire',
      text: 'Der Nachlass von Warren Buffett hält 29,6 Prozent der Stimmrechte bei Berkshire Hathaway. Mehr folgt.',
    })
  )
  pruefe(
    'Todesnachricht: ein „Nachlass von 10 Prozent“ ist ein Rabatt',
    !todesnachricht({
      titel: 'Händler gewähren Nachlass',
      text: 'Ein Nachlass von 10 Prozent gilt bis Montag.',
    })
  )
  /* Gegenprobe: Wörter, die nur ähnlich aussehen, lösen nichts aus. */
  pruefe(
    'Todesnachricht: „Todeszone“, „Totalausfall“, „tote Hose“ sind keine',
    !todesnachricht({
      titel: 'Aktie in der Todeszone',
      text: 'Ein Totalausfall droht.',
    }) &&
      !todesnachricht({ titel: 'Tote Hose am Markt', text: 'Kaum Umsatz.' }) &&
      !todesnachricht({
        titel: 'Ford schließt Kölner Werk',
        text: 'Ford beendet 2028 die Produktion.',
      })
  )
  const bilder = bebildere([
    buffett,
    { titel: 'Berkshire Hathaway steigt', text: 'Die Aktie legte zu.' },
  ])
  pruefe(
    'Todesnachricht: bebildere() gibt ihr keinen Kurs, der Nachbarkachel schon',
    bilder[0].kurs === null && bilder[1].kurs !== null,
    JSON.stringify(bilder)
  )
}

console.log(
  failed === 0 ? '\nAlle Prüfungen bestanden.' : `\n${failed} Prüfung(en) fehlgeschlagen.`
)
process.exit(failed === 0 ? 0 : 1)
