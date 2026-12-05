/**
 * Sucht für jede Kachel der heutigen Tagesnews ein neues Foto auf Wikimedia
 * Commons und legt es ab – Gründe in `lib/instagram-tagesbilder.ts`.
 *
 * Läuft auf einem GitHub-Läufer (`instagram-bilder.yml`); diese Umgebung
 * erreicht Commons nicht. Schreibt `lib/instagram/tagesbilder/<tag>-<n>.jpg`
 * und trägt jede Datei ins Register ein. Was keine Datei findet, bekommt
 * keinen Eintrag – dort bleibt das feste Motiv.
 *
 *   DATUM=2026-10-21 node --experimental-strip-types \
 *     --import ./scripts/alias-hook.mjs scripts/instagram-bilder.ts
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

import {
  kandidatVon,
  logobild,
  type Seite,
  suche,
  sucheIn,
  sucheLogo,
  urheberVon,
  zuschnitt,
} from '@/lib/commons-suche'
import { DECKBLATT_FOTO_OBEN } from '@/lib/instagram-bild'
import { kachelKurs } from '@/lib/instagram-kurs'
import {
  bebildere,
  istMarkt,
  kursZurKachel,
  todesnachricht,
} from '@/lib/instagram-motive'
import {
  dateiname,
  deckblattSuchen,
  doppelteBilder,
  type Tagesbild,
  leseRegister,
  logoName,
  logoPasst,
  MARKENBILD,
  REGISTER,
  suchenFuer,
  TAGESBILDER,
  taugt,
  verwendeteTitel,
} from '@/lib/instagram-tagesbilder'

const DATUM =
  process.env.DATUM ??
  new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(new Date())
const plan = JSON.parse(readFileSync(`data/instagram/${DATUM}.json`, 'utf8')) as {
  kacheln: { titel: string; text: string }[]
}
const register = leseRegister()
/*
  Steht der Tag schon im Register, bleibt er – ein zweiter Anstoß aus dem
  Bau ersetzte sonst Bilder, die schon geprüft oder veröffentlicht sind.
  Neu gesucht wird nur mit NEU=1.
*/
if (register[DATUM] && process.env.NEU !== '1') {
  console.log(
    `Für ${DATUM} stehen schon Tagesbilder im Register – nichts zu tun (NEU=1 sucht neu).`
  )
  process.exit(0)
}
const verwendet = verwendeteTitel(register)
/*
  Ein zweiter Lauf am selben Tag ersetzt die Bilder – mit anderen, denn die
  ersten bleiben verbraucht. Mit NUR=4,6 nur diese Stellen; die übrigen
  bleiben, wie sie sind (21.10.2026: vier passten, eins nicht).
*/
/*
  Von Hand Gewähltes bleibt (07.11.2026). Die Reparatur sucht die Stellen,
  die eine Bildprüfung abgelehnt hat – geprüft wurde aber die Website, und
  die trug die Auswahl von Hand noch nicht: Der Bau lief erst danach. So
  ersetzte die Reparatur am 07.11. zweimal das Arbeitsministerium und das
  Logo von Daimler Truck wieder durch Einkaufswagen und Stiftungslogo.
  Eine Stelle, die ein Mensch gewählt hat, ersetzt nur ein Mensch.
*/
const vonHand = (b: Tagesbild) =>
  b.suche.startsWith('von Hand') || b.suche.startsWith('Logo auf ')
const nur = (process.env.NUR ?? '')
  .split(',')
  .map(Number)
  .filter(Boolean)
  .filter((stelle) => {
    const b = (register[DATUM] ?? []).find((x) => x.stelle === stelle)
    if (b && vonHand(b)) {
      console.log(`Stelle ${stelle}: von Hand gewählt (${b.titel}) – bleibt.`)
      return false
    }
    return true
  })
if (process.env.NUR && !nur.length) {
  console.log('Alle genannten Stellen sind von Hand gewählt – nichts zu suchen.')
  process.exit(0)
}
const heute: Tagesbild[] = nur.length
  ? (register[DATUM] ?? []).filter((b) => !nur.includes(b.stelle))
  : []
mkdirSync(TAGESBILDER, { recursive: true })

const themen = bebildere(plan.kacheln)
for (const [i, kachel] of plan.kacheln.entries()) {
  const stelle = i + 2
  if (nur.length && !nur.includes(stelle)) continue
  /*
    Krypto, Rohstoffe, Indizes, Währungen: nur der Kurs, kein Foto
    (Betreiber, 04.12.2026 – „Bitcoin stürzt ab" bekam eine Frau mit Tresor
    und darunter das Kurskästchen). Die Kachel zeichnet den Verlauf selbst
    (`bildart()` in `lib/instagram-motive.ts`), hier wird nichts gesucht.
  */
  if (istMarkt(themen[i].kurs)) {
    console.log(
      `Kachel ${stelle} „${kachel.titel}": Markt ${themen[i].kurs} – nur Kursverlauf, kein Foto.`
    )
    continue
  }
  let gefunden = false
  const suchen = suchenFuer(kachel.titel, themen[i].motiv ?? 'boerse', kachel.text)
  /*
    Ein Unternehmen ohne Markenfoto bekommt seinen Kursverlauf, nicht ein
    Foto aus den allgemeinen Begriffen (Betreiber, 24.10.2026: „Wenn sich da
    kein richtiges Bild finden lässt, dann einfach ein Chart"). Am selben Tag
    kamen für Munich Re ein unbekannter Redner und für American Express eine
    Kreditkarte mit fremdem Namen.
  */
  /*
    Und hat das Unternehmen einen Kurs im Bestand, kommt gleich der Verlauf –
    ohne Umweg über die Markensuche. Am 26.10.2026 fand „Alphabet sign" eine
    Tafel der tansanischen Gebärdensprache („Manual alphabet – F"): Wort und
    Schild standen beide im Titel, das Bild hatte mit Google nichts zu tun.
  */
  /*
    Nur ein Verlauf, den die Kachel auch zeichnen wird: Lehnt `kachelKurs()`
    ab (Richtung offen, Zahl weicht ab, Kurs veraltet), stand bis zum
    29.10.2026 trotzdem „Kurs" im Register – und die Kachel zeigte das feste
    Motiv. Bei der UBS („Zahlen gut, Kurs fällt") war das ein Banktresor,
    acht Reparaturen lang. Dann wird ein Foto gesucht.
  */
  const kandidat =
    !todesnachricht(kachel) && suchen.some((s) => s.marke)
      ? kursZurKachel(kachel.titel)
      : null
  const symbol = kandidat && (await kachelKurs(kandidat, kachel, DATUM)) ? kandidat : null
  if (kandidat && !symbol)
    console.log(`Kachel ${stelle}: Kursverlauf ${kandidat} taugt nicht – suche ein Foto.`)
  for (const s of suchen) {
    if (symbol) {
      heute.push({
        stelle,
        datei: '',
        titel: `Kurs: ${symbol}`,
        seite: '',
        lizenz: 'Kursgrafik',
        urheber: '',
        suche: 'kein Markenfoto – Kursverlauf',
        kurs: symbol,
      })
      console.log(
        `Kachel ${stelle} „${kachel.titel}": kein Markenfoto – Kursverlauf ${symbol}`
      )
      gefunden = true
      break
    }
    let seiten: Seite[]
    try {
      seiten = s.nurAusgezeichnet
        ? await sucheIn(`${s.begriff} incategory:Quality_images`)
        : await suche(s.begriff)
    } catch (fehler) {
      console.log(`  ${s.begriff}: ${(fehler as Error).message}`)
      continue
    }
    for (const seite of seiten) {
      const kandidat = kandidatVon(seite)
      if (
        !kandidat ||
        !taugt(kandidat, verwendet, s.mussEnthalten, s.stichwoerter, s.person, s.thema)
      )
        continue
      if (s.marke && !MARKENBILD.test(seite.title)) continue
      const jpeg = await zuschnitt(seite)
      if (!jpeg) continue
      const datei = dateiname(DATUM, stelle, seite.title)
      writeFileSync(join(TAGESBILDER, datei), jpeg)
      heute.push({
        stelle,
        datei,
        titel: seite.title,
        seite: seite.imageinfo![0].descriptionurl,
        lizenz: kandidat.lizenz,
        urheber: urheberVon(seite),
        suche: s.begriff,
      })
      verwendet.add(seite.title)
      console.log(
        `Kachel ${stelle} „${kachel.titel}": ${seite.title} (${kandidat.lizenz}, „${s.begriff}")`
      )
      gefunden = true
      break
    }
    if (gefunden) break
  }
  /*
    Kein Foto, aber ein Unternehmen im Titel: dann sein Logo auf heller
    Fläche – so, wie es am 31.10. und 01.11.2026 jedes Mal von Hand gesetzt
    wurde (Binance, OpenAI, Meta). Der Name ist das erste Wort des Titels;
    genommen wird nur eine freie Zeichnung, deren Titel den Namen und
    „logo" trägt. Ob das Logo zur Meldung passt, prüft danach die
    Sichtprüfung wie jedes andere Bild.
  */
  if (!gefunden) {
    const name = todesnachricht(kachel) ? null : logoName(kachel.titel)
    if (name) {
      try {
        for (const seite of await sucheLogo(name)) {
          const k = kandidatVon(seite)
          if (
            !k ||
            !logoPasst(seite.title, kachel.titel, name) ||
            verwendet.has(seite.title) ||
            !/^(Public domain|CC0|PD\b|PDM|CC BY(-SA)? \d)/i.test(k.lizenz)
          )
            continue
          const jpeg = await logobild(seite, '#F2F2F2')
          if (!jpeg) continue
          const datei = dateiname(DATUM, stelle, seite.title)
          writeFileSync(join(TAGESBILDER, datei), jpeg)
          heute.push({
            stelle,
            datei,
            titel: seite.title,
            seite: seite.imageinfo![0].descriptionurl,
            lizenz: k.lizenz,
            urheber: urheberVon(seite),
            suche: `Logo „${name}"`,
          })
          verwendet.add(seite.title)
          console.log(
            `Kachel ${stelle} „${kachel.titel}": Logo ${seite.title} (${k.lizenz})`
          )
          gefunden = true
          break
        }
      } catch (fehler) {
        console.log(`  Logo ${name}: ${(fehler as Error).message}`)
      }
    }
  }
  if (!gefunden)
    console.log(
      `::warning::Kachel ${stelle} „${kachel.titel}": kein neues Bild – das feste Motiv bleibt.`
    )
}

/*
  Das Deckblatt (Stelle 1) mit einem Foto zum Tag (29.10.2026). Unter der
  Schrift über die volle Breite – `deckblattMitFoto()`. Ohne Treffer
  bleibt die feste Reihe aus `lib/instagram/titelbilder/`.
*/
if (!nur.length || nur.includes(1)) {
  let gefunden = false
  for (const s of deckblattSuchen(plan.kacheln)) {
    let seiten: Seite[]
    try {
      seiten = await suche(s.begriff)
    } catch (fehler) {
      console.log(`  ${s.begriff}: ${(fehler as Error).message}`)
      continue
    }
    for (const seite of seiten) {
      const kandidat = kandidatVon(seite)
      if (
        !kandidat ||
        !taugt(kandidat, verwendet, s.mussEnthalten, s.stichwoerter, s.person, s.thema)
      )
        continue
      const jpeg = await zuschnitt(seite, 1080, 1350 - DECKBLATT_FOTO_OBEN)
      if (!jpeg) continue
      const datei = dateiname(DATUM, 1, seite.title)
      writeFileSync(join(TAGESBILDER, datei), jpeg)
      heute.push({
        stelle: 1,
        datei,
        titel: seite.title,
        seite: seite.imageinfo![0].descriptionurl,
        lizenz: kandidat.lizenz,
        urheber: urheberVon(seite),
        suche: s.begriff,
      })
      verwendet.add(seite.title)
      console.log(`Deckblatt: ${seite.title} (${kandidat.lizenz}, „${s.begriff}")`)
      gefunden = true
      break
    }
    if (gefunden) break
  }
  if (!gefunden)
    console.log('::warning::Deckblatt: kein Foto zum Tag – die feste Reihe bleibt.')
}

const doppelt = doppelteBilder(heute)
if (doppelt.length) throw new Error(`Doppelt: ${doppelt.join('; ')}`)
register[DATUM] = heute.sort((a, b) => a.stelle - b.stelle)
writeFileSync(REGISTER, `${JSON.stringify(register, null, 2)}\n`)
console.log(`${heute.length} von ${plan.kacheln.length} Kacheln mit Tagesbild.`)
