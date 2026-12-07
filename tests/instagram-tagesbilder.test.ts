/**
 * Tagesbilder: jeden Tag neue Fotos, keins zweimal – Anlass in
 * `lib/instagram-tagesbilder.ts`.
 *
 * Ausführen mit `npm test`.
 */
import { existsSync } from 'node:fs'

import { marketDefinitions } from '@/data/markets'
import {
  bebildere,
  bildart,
  istMarkt,
  kursZurKachel,
  MOTIVE,
  motiveVomVortag,
} from '@/lib/instagram-motive'
import {
  deckblattSuchen,
  logoName,
  logoPasst,
  themaPasst,
  type Kandidat,
  dateiname,
  doppelteBilder,
  leseRegister,
  SUCHE,
  suchenFuer,
  TAGESBILDER,
  taugt,
  bildnachweis,
  MARKENBILD,
  tagesbild,
  tageskurs,
  titelAusSeite,
  verwendeteTitel,
} from '@/lib/instagram-tagesbilder'

let failed = 0
function pruefe(was: string, bedingung: boolean, hinweis = ''): void {
  if (bedingung) console.log(`OK   ${was}`)
  else {
    failed++
    console.log(`FEHL ${was}${hinweis ? `\n     ${hinweis}` : ''}`)
  }
}

/*
  Keine Kachel zeigt das Bild einer anderen – an keinem Tag im Register.
  Am 26.10.2026 überschrieb die Wahl des Audi-Werks (Stelle 3) die Datei des
  Ifo-Logos, das nach dem Umsortieren noch unter `…-3.jpg` lag.
*/
for (const [tag, eintraege] of Object.entries(leseRegister())) {
  const fehler = doppelteBilder(eintraege)
  pruefe(`${tag}: jede Kachel ein eigenes Bild`, fehler.length === 0, fehler.join('; '))
}
/* Und die Prüfung muss den Fall vom 26.10. beanstanden. */
{
  const e = (stelle: number, datei: string) => ({
    stelle,
    datei,
    titel: `File:${stelle}.jpg`,
    seite: '',
    lizenz: 'CC0',
    urheber: '',
    suche: '',
  })
  const inhalt: Record<string, Buffer> = {
    'a.jpg': Buffer.from('werk'),
    'b.jpg': Buffer.from('werk'),
    'c.jpg': Buffer.from('logo'),
  }
  const lesen = (d: string) => inhalt[d] ?? null
  pruefe(
    'dieselbe Datei an zwei Stellen fällt auf',
    doppelteBilder([e(3, 'a.jpg'), e(5, 'a.jpg')], lesen).length > 0
  )
  pruefe(
    'derselbe Inhalt unter zwei Namen fällt auf',
    doppelteBilder([e(3, 'a.jpg'), e(5, 'b.jpg')], lesen).length > 0
  )
  pruefe(
    'eine fehlende Datei fällt auf',
    doppelteBilder([e(3, 'x.jpg')], lesen).length > 0
  )
  pruefe(
    'zwei verschiedene Bilder sind in Ordnung',
    doppelteBilder([e(3, 'a.jpg'), e(5, 'c.jpg')], lesen).length === 0
  )
  pruefe(
    'der Dateiname hängt am Bild, nicht nur an der Stelle',
    dateiname('2026-10-26', 3, 'File:A.jpg') !== dateiname('2026-10-26', 3, 'File:B.jpg')
  )
}

/* Jedes Motiv hat Suchbegriffe – sonst sucht seine Kachel nach der Börse. */
for (const m of MOTIVE)
  pruefe(`Motiv ${m.id} hat Suchbegriffe`, (SUCHE[m.id]?.length ?? 0) > 0)

/* Was taugt – jede Bedingung einmal verletzt. */
const gut: Kandidat = {
  titel: 'File:Container ship Hamburg.jpg',
  breite: 3000,
  hoehe: 2000,
  lizenz: 'Public domain',
  einschraenkung: '',
}
const leer = new Set<string>()
pruefe('frei, quer, groß, neu: taugt', taugt(gut, leer))
pruefe('CC0 taugt', taugt({ ...gut, lizenz: 'CC0' }, leer))
pruefe('schon verwendet: taugt nicht', !taugt(gut, new Set([gut.titel])))
pruefe('CC BY-SA mit Nennung: taugt', taugt({ ...gut, lizenz: 'CC BY-SA 4.0' }, leer))
pruefe('CC BY: taugt', taugt({ ...gut, lizenz: 'CC BY 2.0' }, leer))
pruefe(
  'nicht kommerziell: taugt nicht',
  !taugt({ ...gut, lizenz: 'CC BY-NC-SA 2.0' }, leer)
)
pruefe('keine Bearbeitung: taugt nicht', !taugt({ ...gut, lizenz: 'CC BY-ND 4.0' }, leer))
pruefe('GFDL allein: taugt nicht', !taugt({ ...gut, lizenz: 'GFDL' }, leer))
const nachweis = bildnachweis('2099-01-01', {
  '2099-01-01': [
    {
      stelle: 2,
      datei: 'a.jpg',
      titel: 'File:A.jpg',
      seite: '',
      lizenz: 'CC0',
      urheber: 'X',
      suche: '',
    },
    {
      stelle: 3,
      datei: 'b.jpg',
      titel: 'File:B.jpg',
      seite: '',
      lizenz: 'CC BY-SA 4.0',
      urheber: 'Anna Muster',
      suche: '',
    },
  ],
})
pruefe(
  'jedes Bild genannt: CC BY mit Urheber und Lizenz, CC0 als gemeinfrei (01.11.2026)',
  nachweis.includes('Seite 3: Anna Muster, CC BY-SA 4.0') &&
    nachweis.includes('Seite 2: gemeinfrei (CC0)'),
  nachweis
)
pruefe('ohne Bilder keine Zeile', bildnachweis('2099-01-02', {}) === '')
/* 30.11.2026: Kachel 5 trug ein festes Motiv (Trump-Porträt) ohne Nachweis. */
const mitMotiv = bildnachweis('2099-01-02', {}, [
  { stelle: 5, urheber: 'Daniel Torok, Weißes Haus', lizenz: 'Public domain' },
  { stelle: 3, urheber: 'Anna Muster', lizenz: 'CC BY 4.0' },
])
pruefe(
  'feste Motive werden genannt, nach Seite geordnet (30.11.2026)',
  mitMotiv.includes('Seite 5: gemeinfrei (Public domain)') &&
    mitMotiv.indexOf('Seite 3:') < mitMotiv.indexOf('Seite 5:'),
  mitMotiv
)
pruefe(
  'Persönlichkeitsrecht: taugt nicht',
  !taugt({ ...gut, einschraenkung: 'personality' }, leer)
)
pruefe('Hochformat: taugt nicht', !taugt({ ...gut, breite: 2000, hoehe: 3000 }, leer))
pruefe('zu klein: taugt nicht', !taugt({ ...gut, breite: 800, hoehe: 500 }, leer))
pruefe('keine Bilddatei: taugt nicht', !taugt({ ...gut, titel: 'File:Plan.pdf' }, leer))
pruefe(
  'Firmenname fehlt im Titel: taugt nicht',
  !taugt(gut, leer, 'Netflix') &&
    taugt({ ...gut, titel: 'File:Netflix HQ.jpg' }, leer, 'Netflix')
)

/* Der erste Lauf vom 21.10.2026 – vier von fünf Treffern waren keine Fotos zum Thema. */
for (const falsch of [
  'File:Guilmin map of Paris, France, Monuments - Geographicus - Paris-Guilmin.jpg',
  'File:Tittar på Netflix 2015–2019.jpg',
  'File:Outstanding Students for the World visiting the Googleplex, Tabloid Diplomasi 50 2012, p13.jpg',
])
  pruefe(
    `kein Foto zum Thema: ${falsch.slice(5, 50)}…`,
    !taugt({ ...gut, titel: falsch }, leer)
  )
pruefe(
  'Eisvogel für „Japan container ship": kein Stichwort im Titel',
  !taugt(
    { ...gut, titel: 'File:Common kingfisher in Japan, January 2019.jpg' },
    leer,
    undefined,
    ['container', 'ship']
  )
)
pruefe(
  'dasselbe Foto unbeschnitten: verwendet',
  !taugt({ ...gut, titel: 'File:Euro coins and banknotes.jpg' }, verwendeteTitel({}))
)
pruefe(
  'Handschlag mit Geldscheinen: sieht aus wie Bestechung',
  !taugt(
    {
      ...gut,
      titel:
        'File:10 - hands shaking with euro bank notes inside handshake - public domain photo image 01.JPG',
    },
    leer
  )
)
pruefe(
  'Ferienwohnzimmer für Netflix (21.10.): taugt nicht',
  !taugt(
    {
      ...gut,
      titel:
        'File:This room has a flat screen TV with Roku and a DVD player. The couch can convert to a bed.jpg',
    },
    leer
  )
)
pruefe(
  'PNG taugt nicht – Fotos sind JPEG',
  !taugt({ ...gut, titel: 'File:Hafen.png' }, leer)
)
pruefe(
  'die festen Motive zählen als verwendet',
  verwendeteTitel({}).has('File:Euro coins and banknotes (cropped).jpg')
)
pruefe(
  'Fundstelle → Titel',
  titelAusSeite(
    'https://commons.wikimedia.org/wiki/File:Palais_Bourbon,_Paris_7e,_NW_View_140402_1.jpg'
  ) === 'File:Palais Bourbon, Paris 7e, NW View 140402 1.jpg'
)

/* Die Suchen an den Kacheln vom 21.10.2026, an denen die Regel entstand. */
const japan = suchenFuer('Japans Exporte schwächeln', 'hafen')
pruefe(
  'Japan: das Land vor dem Hafen',
  japan[0]?.begriff === 'Japan container ship',
  JSON.stringify(japan[0])
)
const netflix = suchenFuer('Netflix-Aktie fällt', 'boerse')
pruefe(
  'Netflix: zuerst das Logo, nur mit dem Namen im Titel',
  netflix[0]?.begriff === 'Netflix logo' && netflix[0]?.mussEnthalten === 'Netflix',
  JSON.stringify(netflix[0])
)
const google = suchenFuer('Google-Ausfall trifft Banken', 'smartphone')
pruefe(
  'Google: die Marke zählt wie ein Name',
  google[0]?.mussEnthalten === 'Google',
  JSON.stringify(google[0])
)
pruefe(
  'ohne Land und Firma: die Begriffe des Motivs',
  suchenFuer('Rekord bei Haushaltsvermögen', 'euro')[0]?.begriff === SUCHE.euro[0]
)

/* Der 22.10.2026 – Wasserbüffel für UK-Inflation, Laborgerät für Qiagen. */
pruefe(
  '„piggy bank" findet kein Flussufer: jedes Wort muss im Titel stehen',
  !taugt(
    { ...gut, titel: 'File:Don Puay river bank landscape at sunset.jpg' },
    leer,
    undefined,
    ['piggy', 'bank']
  )
)
const uk = suchenFuer(
  'UK-Inflation auf 3,5 %',
  'euro',
  'Eine Zinserhöhung der Bank of England gilt nun als nahezu sicher.'
)
pruefe(
  'UK-Inflation: zuerst der Notenbankchef am Pult, nicht die Fassade',
  uk[0]?.begriff === 'press conference deepcat:"Andrew Bailey (banker)"' &&
    uk[0]?.person === true,
  JSON.stringify(uk[0])
)
pruefe(
  '… danach die Bank of England, nur ausgezeichnete Fotos',
  uk.find((s) => !s.person)?.begriff === 'Bank of England' &&
    uk.filter((s) => !s.person).every((s) => s.nurAusgezeichnet)
)
pruefe(
  'Fed im Text: Warsh',
  suchenFuer('Fed senkt Zins', 'fed')[0]?.begriff.endsWith('deepcat:"Kevin Warsh"')
)
pruefe(
  'EZB: Lagarde',
  suchenFuer('EZB hält Zins', 'ezb')[0]?.begriff.endsWith('deepcat:"Christine Lagarde"')
)
pruefe(
  'nie über den Namen allein – der Baseballspieler Andrew Bailey (22.10.)',
  uk.filter((s) => s.person).every((s) => s.begriff.includes('deepcat:'))
)
pruefe(
  'ohne Geldpolitik kein Notenbankchef',
  !suchenFuer('Frankreich: Rendite 5 %', 'frankreich').some((s) => s.person)
)
const warsh: Kandidat = {
  ...gut,
  titel:
    "File:Chairman Warsh answers reporters' questions at the FOMC press conference on June 17, 2026 (2).jpg",
}
pruefe(
  'Pressekonferenz: beim Menschen im Amt das Bild …',
  taugt(warsh, leer, 'Chairman Warsh', undefined, true)
)
pruefe('… bei einer Sache ein Ausschluss', !taugt(warsh, leer))
pruefe(
  'Persönlichkeitsrecht hält einen Amtsträger nicht auf, anderes schon',
  taugt({ ...warsh, einschraenkung: 'personality' }, leer, 'Warsh', undefined, true) &&
    !taugt(
      { ...warsh, einschraenkung: 'personality|trademarked' },
      leer,
      'Warsh',
      undefined,
      true
    )
)
const qiagen = suchenFuer('EQT übernimmt Qiagen', 'boerse')
pruefe(
  'Qiagen: nie der bloße Name, nur Logo/Schild/Sitz/Gebäude',
  qiagen.filter((s) => s.mussEnthalten).every((s) => s.marke && s.begriff !== 'Qiagen')
)
pruefe(
  'Laborgerät ist kein Markenbild',
  !MARKENBILD.test('File:Rotor-Gene Q thermocycle of Qiagen.jpg')
)
pruefe(
  'Schriftzug am Gebäude ist eins',
  MARKENBILD.test('File:Qiagen headquarters Hilden.jpg')
)

/* Ein Kursverlauf statt eines Fotos (24.10.2026, Munich Re). */
const mitKurs = {
  '2099-01-01': [
    {
      stelle: 4,
      datei: '',
      titel: 'Kurs: munich-re',
      seite: '',
      lizenz: 'Kursgrafik',
      urheber: '',
      suche: '',
      kurs: 'munich-re',
    },
  ],
}
pruefe(
  'Kursverlauf statt Foto: kein Bild, aber das Symbol',
  tagesbild('2099-01-01', 4, mitKurs) === null &&
    tageskurs('2099-01-01', 4, mitKurs) === 'munich-re'
)
pruefe(
  '… und er zählt nicht als verwendete Datei',
  !verwendeteTitel(mitKurs).has('Kurs: munich-re')
)
pruefe('… und braucht keine Nennung', bildnachweis('2099-01-01', mitKurs) === '')

/* Der 26.10.2026 – zwei beanstandete Bilder kamen wieder. */
pruefe(
  'Olympia-Ringe am Eiffelturm: abgelehnt, auch ohne Register',
  !taugt(
    { ...gut, titel: 'File:Olympic rings on the Eiffel Tower 2024 (5).jpg' },
    verwendeteTitel({})
  ) &&
    !taugt({ ...gut, titel: 'File:Olympic rings on the Eiffel Tower 2024 (7).jpg' }, leer)
)
pruefe(
  'Gebärdensprache ist kein Firmenschild',
  !taugt(
    { ...gut, titel: 'File:Tanzanian Sign Language (TSL) - Manual alphabet - G.jpg' },
    leer,
    'Alphabet'
  )
)

/* Das Register: keine Datei zweimal, jede liegt bereit. */
const register = leseRegister()
const titel = Object.values(register).flatMap((tag) =>
  tag.filter((b) => !b.kurs).map((b) => b.titel)
)
pruefe(
  `keine Commons-Datei zweimal (${titel.length})`,
  new Set(titel).size === titel.length
)
for (const [tag, bilder] of Object.entries(register))
  for (const b of bilder) {
    if (b.kurs) {
      pruefe(
        `${tag}, Kachel ${b.stelle}: Kursverlauf ${b.kurs} steht im Kursbestand`,
        marketDefinitions.some((m) => m.symbol === b.kurs)
      )
      continue
    }
    pruefe(
      `${tag}, Kachel ${b.stelle}: Datei liegt bereit`,
      existsSync(`${TAGESBILDER}/${b.datei}`)
    )
    pruefe(
      `${tag}, Kachel ${b.stelle}: frei`,
      /^(Public domain|CC0|PD|PDM|CC BY(-SA)? \d)/i.test(b.lizenz) ||
        /* Ein Foto, das der Betreiber selbst geschickt hat (24.10.2026, Amex). */
        b.lizenz === 'vom Betreiber gestellt',
      b.lizenz
    )
  }

/* Ohne Tagesbild: kein Motiv vom Vortag. */
const vortag = motiveVomVortag('2026-10-21')
pruefe(
  'am 21.10. gesperrt: Frankreich, Hafen, Euro vom 20.10.',
  ['frankreich', 'hafen', 'euro'].every((m) => vortag.includes(m)),
  JSON.stringify(vortag)
)
const ohneVortag = bebildere(
  [{ titel: 'Frankreich: Soldaten-Einsatz', text: 'Frankreichs Innenminister …' }],
  vortag
)
pruefe(
  '… und Frankreich bekommt dann nicht das Bild vom Vortag',
  ohneVortag[0].motiv !== 'frankreich'
)

/* Der 28.10.2026 – Tresor für IG Metall, Einkaufswagen für Firmenkredite,
   New York für den Dax. Die echten Kacheln des Tages. */
const igMetall = suchenFuer(
  'IG Metall: Angebot abgelehnt',
  'tresor',
  'Die IG Metall hat das erste Lohnangebot der Arbeitgeber abgelehnt. Ab Sonntag sind in der Metall- und Elektroindustrie Warnstreiks möglich.'
)
pruefe(
  'IG Metall: zuerst der Warnstreik, nicht der Tresor des Rückfalls',
  igMetall[0]?.begriff === 'IG Metall Warnstreik' &&
    igMetall[0]?.mussEnthalten === 'streik',
  JSON.stringify(igMetall[0])
)
const kredite = suchenFuer(
  'Kredite für Firmen strenger',
  'konsum',
  'Deutsche Banken haben ihre Kreditrichtlinien für Unternehmen im dritten Quartal weiter verschärft.'
)
pruefe(
  'Firmenkredite: zuerst die Bundesbank, nicht der Einkaufswagen',
  kredite[0]?.begriff === 'Deutsche Bundesbank Frankfurt',
  JSON.stringify(kredite[0])
)
const israel = suchenFuer(
  'Israel-Wahl: Börse -3%',
  'boerse',
  'Bei der Parlamentswahl in Israel verfehlte das Lager von Benjamin Netanyahu die Mehrheit. Der Leitindex fiel um drei Prozent, der Schekel ebenfalls.'
)
pruefe(
  'Israel: zuerst die Börse Tel Aviv, nicht die Euro-Scheine des Rückfalls',
  israel[0]?.begriff === 'Tel Aviv Stock Exchange' &&
    israel[0]?.mussEnthalten === 'tel aviv',
  JSON.stringify(israel[0])
)
const deckTrump = deckblattSuchen([
  { titel: 'Fed pausiert bei Zinsen', text: 'Die US-Notenbank …' },
  { titel: 'Zölle: Neue Runde', text: 'Präsident Trump kündigte an …' },
])
pruefe(
  'Deckblatt: Trump aus einer späteren Meldung vor dem Thema der ersten',
  deckTrump[0]?.begriff === 'speech deepcat:"Donald Trump"' &&
    deckTrump[0]?.person === true,
  JSON.stringify(deckTrump[0])
)
const deckOhne = deckblattSuchen([
  { titel: 'Israel-Wahl: Börse -3%', text: 'Der Leitindex fiel.' },
])
pruefe(
  'Deckblatt ohne Person: das Thema der ersten Meldung',
  deckOhne[0]?.begriff === 'Tel Aviv Stock Exchange',
  JSON.stringify(deckOhne[0])
)
const dax = suchenFuer(
  'Dax-Aktien: Handel 24/7',
  'boerse',
  '40 Dax-Aktien sind ab sofort rund um die Uhr handelbar.'
)
pruefe(
  'Dax: die Frankfurter Börse, nicht die New Yorker',
  dax[0]?.begriff === 'Frankfurt Stock Exchange' && dax[0]?.mussEnthalten === 'frankfurt',
  JSON.stringify(dax[0])
)
pruefe(
  '… nur der Titel einer Datei mit „frankfurt" taugt',
  !taugt(
    { ...gut, titel: 'File:New York Stock Exchange trading floor.jpg' },
    leer,
    'frankfurt'
  )
)
const zins = suchenFuer(
  'Zinsentscheid heute',
  'fed',
  'Die US-Notenbank Fed entscheidet heute über die Leitzinsen. Vor der Entscheidung stand der Dax laut Handelsblatt bereits unter Druck.'
)
pruefe(
  'Fed-Kachel mit „Dax" nur im Text: der Notenbankchef bleibt vorn',
  zins[0]?.person === true,
  JSON.stringify(zins[0])
)

/* Logo-Rückfall (01.11.2026): der Name aus dem Kacheltitel. */
{
  const { logoName } = await import('../lib/instagram-tagesbilder.ts')
  const faelle: [string, string | null][] = [
    ['OpenAI: 20 Mrd. Dollar', 'OpenAI'],
    ['Meta: Ausblick gesenkt', 'Meta'],
    ['Binance-Hack: 6,3 Mrd. $', 'Binance'],
    ['Inflation: 2,8 %', null],
    ['Arbeitsmarkt: 2,955 Mio.', null],
    ['BOJ hält den Zins', null],
    ['Euro nahe Jahrestief', null],
    ['US-Zwischenwahlen', null],
    ['Krypto-Raub: FBI ermittelt', null],
  ]
  for (const [titel, erwartet] of faelle)
    pruefe(
      `Logo-Name aus „${titel}" ist ${erwartet ?? 'keiner'}`,
      logoName(titel) === erwartet
    )
}

/*
  Bildwahl je Thema, ein Bild je Folie (Betreiber, 02.–04.12.2026). Jeder
  bekannte Fehltreffer ist ein Fall; Gegenprobe: das passende Bild gilt.
*/
{
  const foto = (titel: string, kategorien = ''): Kandidat => ({
    ...gut,
    titel,
    kategorien,
  })
  /* Buffett → „Alex Warren (logo)", Ford → „Ford GoBike", Bund → Medizinischer Dienst. */
  pruefe(
    'Buffett: „Alex Warren (logo)" ist kein Logo zur Kachel',
    !logoPasst('File:Alex Warren (logo).svg', 'Warren Buffett gestorben', 'Warren')
  )
  pruefe(
    'Ford: „Ford GoBike logo" ist kein Logo zur Kachel',
    !logoPasst('File:Ford GoBike logo.svg', 'Ford schließt Kölner Werk', 'Ford')
  )
  pruefe(
    'Bund: kein Logo-Name, und „Medizinischer Dienst Bund logo" passt nicht',
    logoName('Bund braucht mehr Schulden') === null &&
      !logoPasst(
        'File:Medizinischer Dienst Bund logo.svg',
        'Bund braucht mehr Schulden',
        'Bund'
      )
  )
  for (const [datei, titel, name] of [
    ['File:OPEC Logo.svg', 'OPEC streitet über Quoten', 'OPEC'],
    ['File:Ceconomy 2017 logo.svg', 'Ceconomy soll von der Börse', 'Ceconomy'],
    ['File:Trade Republic logo 2021.svg', 'Trade Republic lockt Kunden', 'Trade'],
    ['File:Commerzbank-Logo.svg', 'Commerzbank-Vorstand wackelt', 'Commerzbank'],
    ['File:Lufthansa Logo 2018.svg', 'Lufthansa-Tarifstreit endet', 'Lufthansa'],
  ])
    pruefe(`Gegenprobe: ${datei} passt zu „${titel}"`, logoPasst(datei, titel, name))

  /* Wall Street → Schild in Caernarfon. */
  const wallStreet = suchenFuer('Wall Street im Aufwind', 'boerse').find(
    (s) => s.begriff === 'Wall Street sign'
  )
  const taugtFuer = (k: Kandidat, s = wallStreet!) =>
    taugt(k, leer, s.mussEnthalten, s.stichwoerter, s.person, s.thema)
  pruefe(
    'Wall Street: Schild in Caernarfon taugt nicht',
    !taugtFuer(
      foto('File:Wall Street sign, Caernarfon.jpg', 'Caernarfon|Street signs in Wales')
    )
  )
  pruefe(
    'Gegenprobe: Wall-Street-Schild in Manhattan taugt',
    taugtFuer(foto('File:Wall Street sign.jpg', 'Wall Street|Street signs in Manhattan'))
  )
  /* Euro-Scheine zu US-Jobs. */
  const usJobs = suchenFuer('Mehr Jobs in den USA', 'euro')
  pruefe(
    'US-Jobs: keine Suche lässt Euro-Scheine ohne Bezug zu den USA zu',
    usJobs.every(
      (s) =>
        !taugt(
          foto('File:Euro banknotes 2013.jpg', 'Euro banknotes|Money of the Eurozone'),
          leer,
          s.mussEnthalten,
          s.stichwoerter,
          s.person,
          s.thema
        )
    )
  )
  pruefe(
    'Thema steht in der Kategorie: zählt',
    themaPasst(foto('File:Piggy bank.jpg', 'Savings in the United States'), [
      'United States',
    ])
  )

  /* Bitcoin → Frau mit Tresor und darunter das Kurskästchen. */
  pruefe('Bitcoin ist ein Markt', istMarkt(kursZurKachel('Bitcoin stürzt ab')))
  pruefe(
    'Gold, Dax, Yen sind Märkte',
    ['Gold auf Rekord', 'Dax im Minus', 'Yen fällt weiter'].every((t) =>
      istMarkt(kursZurKachel(t))
    )
  )
  pruefe(
    'Gegenprobe: Commerzbank ist kein Markt',
    !istMarkt(kursZurKachel('Commerzbank-Vorstand wackelt'))
  )
  const alle = { verlauf: false, markt: false, tagesbild: true, kurs: true, motiv: true }
  pruefe(
    'Markt: nur der Kurs, auch mit Foto im Register',
    bildart({ ...alle, markt: true }) === 'kurs'
  )
  pruefe(
    'Markt ohne Kurs: kein Stockfoto',
    bildart({ ...alle, markt: true, kurs: false }) === null
  )
  pruefe(
    'Markt ohne Kurs, Logo von Hand: das Logo',
    bildart({ ...alle, markt: true, kurs: false, logo: true }) === 'tagesbild'
  )
  pruefe(
    'Markt mit Kurs: der Kurs schlägt das Logo',
    bildart({ ...alle, markt: true, logo: true }) === 'kurs'
  )
  pruefe(
    'Gegenprobe: Logo ohne Datei ist nichts',
    bildart({ ...alle, markt: true, kurs: false, tagesbild: false, logo: true }) === null
  )
  pruefe('Foto und Kurs: nur das Foto', bildart(alle) === 'tagesbild')
  pruefe(
    'Unternehmen ohne Foto: der Kurs, nicht das feste Motiv',
    bildart({ ...alle, tagesbild: false }) === 'kurs'
  )
  pruefe(
    'Nichts gefunden: das feste Motiv',
    bildart({ ...alle, tagesbild: false, kurs: false }) === 'motiv'
  )
}

/*
  Gegenprobe über 20 Artikel (02.–05.12.2026): fünf Bilder passten nicht zum
  Thema. Jeder Fall steht hier.
*/
{
  const trump = deckblattSuchen([{ titel: 'Trump hält Rede', text: '' }])[0]
  pruefe(
    'Deckblatt Trump: „Kamala Harris meeting …" taugt nicht, ein Trump-Foto schon',
    !taugt(
      { ...gut, titel: 'File:Kamala Harris meeting with Syrian constituents. 01.jpg' },
      leer,
      trump.mussEnthalten,
      undefined,
      true
    ) &&
      taugt(
        { ...gut, titel: 'File:President Donald Trump delivers a speech.jpg' },
        leer,
        trump.mussEnthalten,
        undefined,
        true
      )
  )
  pruefe(
    'Ein Mensch hat kein Logo: Buffett, Huang',
    logoName('Warren Buffett gestorben') === null &&
      logoName('Huang jetzt vor dem Senat') === null
  )
  const huang = suchenFuer('Huang jetzt vor dem Senat', 'kapitol')[0]
  pruefe(
    'Mensch in der Überschrift: zuerst er selbst, mit Namen im Dateititel',
    huang.person === true &&
      huang.begriff.includes('Jensen Huang') &&
      huang.mussEnthalten === 'huang',
    JSON.stringify(huang)
  )
  const m = (titel: string) => bebildere([{ titel, text: '' }])[0].motiv
  pruefe(
    'China stützt seine Börse: Börse, kein Containerschiff',
    m('China stützt seine Börse') === 'boerse',
    m('China stützt seine Börse') ?? ''
  )
  pruefe(
    'China-Autos: Industrie, kein Containerschiff',
    m('China-Autos vor US-Verbot') === 'industrie',
    m('China-Autos vor US-Verbot') ?? ''
  )
  pruefe(
    'Werksschließung: Industrie, kein Sparschwein',
    m('Ford schließt Kölner Werk') === 'industrie',
    m('Ford schließt Kölner Werk') ?? ''
  )
  pruefe(
    'Gegenprobe: Chinas Exporte bleiben beim Hafen',
    m('Chinas Exporte brechen ein') === 'hafen'
  )
}

console.log(
  failed === 0 ? '\nAlle Prüfungen bestanden.' : `\n${failed} Prüfung(en) fehlgeschlagen.`
)
process.exit(failed === 0 ? 0 : 1)
