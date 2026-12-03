/**
 * Prüfungen für die Sprechfassung des Podcasts.
 *
 * Die Regeln stammen aus der Arbeitsanweisung des von Hand geführten
 * Podcasts; jede Prüfung hier entspricht einem Punkt ihrer Checkliste.
 * Die Zahlwörter sind der heikelste Teil – ein falsches Zahlwort klingt
 * in der Vertonung plausibel und ist trotzdem eine falsche Zahl.
 */

import { readdirSync, readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

import type { DailyEdition } from '../data/editions/types.ts'
import {
  baueFolge,
  folgengewicht,
  folgennummer,
  kernDerUeberschrift,
  ordnungszahl,
  RECHTSHINWEIS_GESPROCHEN,
  sprechbar,
  SATZ_KURZ,
  SATZ_LANG,
  satzrhythmus,
  verdaechtigeAnglizismen,
  WORTZAHL_KAPUTT,
  WORTZIEL_MAX,
  WORTZIEL_MIN,
  zahlwort,
} from '../lib/sprechfassung.ts'

let gescheitert = 0
function pruefe(name: string, ist: unknown, soll: unknown) {
  const ok = JSON.stringify(ist) === JSON.stringify(soll)
  if (!ok) gescheitert++
  console.log(
    `${ok ? 'OK  ' : 'FEHL'} ${name}${ok ? '' : `\n     erwartet ${JSON.stringify(soll)}\n     erhalten ${JSON.stringify(ist)}`}`
  )
}

/* ------------------------------------------------------------- Zahlwörter */

pruefe('null', zahlwort(0), 'null')
pruefe('eins allein', zahlwort(1), 'eins')
pruefe('einundzwanzig', zahlwort(21), 'einundzwanzig')
pruefe('siebzehn', zahlwort(17), 'siebzehn')
pruefe('hundert', zahlwort(100), 'einhundert')
pruefe('500', zahlwort(500), 'fünfhundert')
pruefe(
  '26.068 – das Beispiel aus der Vorlage',
  zahlwort(26_068),
  'sechsundzwanzigtausendachtundsechzig'
)
pruefe('2026 als Jahreszahl', zahlwort(2026), 'zweitausendsechsundzwanzig')
pruefe(
  'eine Million zweihunderttausend',
  zahlwort(1_200_000),
  'eine Million zweihunderttausend'
)

pruefe('der 7. ist der siebte', ordnungszahl(7), 'siebte')
pruefe('der 1. ist der erste', ordnungszahl(1), 'erste')
pruefe('der 20. ist der zwanzigste', ordnungszahl(20), 'zwanzigste')
pruefe('der 31. ist der einunddreißigste', ordnungszahl(31), 'einunddreißigste')

/* --------------------------------------------------------- Sprechbarkeit */

pruefe(
  'Prozent mit Nachkommastellen, Ziffer für Ziffer',
  sprechbar('2,8 %'),
  'zwei Komma acht Prozent'
)
pruefe(
  'Punktestand aus der Vorlage',
  sprechbar('26.068,45 Punkte'),
  'sechsundzwanzigtausendachtundsechzig Komma vier fünf Punkte'
)
pruefe('S&P 500', sprechbar('Der S&P 500 stieg.'), 'Der Ess und Pie fünfhundert stieg.')
pruefe('S&P ohne Zahl', sprechbar('Der S&P gab nach.'), 'Der Ess und Pie gab nach.')

/*
  Der Bindestrich, der kein Minuszeichen ist.

  Bis zum 16. September 2026 fasste die Vorzeichenregel jeden Strich vor einer
  Ziffer. Im Bestand traf das fünf Stellen; gesprochen wurde daraus
  „Nässdackminus einhundert". Gemeldet hat es der Betreiber als einen von
  mehreren Sprachfehlern in der Folge.
*/
pruefe(
  'Bindestrich im Namen wird nicht zum Minus',
  sprechbar('der Nasdaq-100 bei 29.224'),
  'der Nässdack-einhundert bei neunundzwanzigtausendzweihundertvierundzwanzig'
)
/*
  Dasselbe an einem Namen, der mit einem Kürzel beginnt.

  Geprüft wird hier der **Bindestrich**, nicht das Kürzel. Bis zum
  27. September 2026 stand als Erwartung „der US-dreißig stieg" – und trug
  damit nebenbei fest, dass „US" gar nicht umgeschrieben wird. Das war keine
  Absicht, sondern der damalige Zustand: „US" fiel in vierzehn Folgen 51 Mal
  und kam jedes Mal als Silbe heraus.

  Seit „US" eine Umschrift hat, lautet die Erwartung „Juh-Ess-dreißig" – und
  die Aussage dieser Prüfung ist unverändert: Aus dem Strich wird kein Minus.
*/
pruefe(
  'Bindestrich hinter einem Kürzel wird nicht zum Minus',
  sprechbar('der US-30 stieg'),
  'der Juh-Ess-dreißig stieg'
)
pruefe(
  'zusammengesetzte Zahl im Wort bleibt heil',
  sprechbar('Ein 9-zu-3-Stillhalten'),
  'Ein neun-zu-drei-Stillhalten'
)
/* Die Gegenprobe: Ein echtes Vorzeichen muss weiterhin gesprochen werden. */
pruefe(
  'echtes Minus bleibt Minus',
  sprechbar('Das Ergebnis lag bei -3,2 %.'),
  'Das Ergebnis lag bei minus drei Komma zwei Prozent.'
)
pruefe(
  'echtes Plus bleibt Plus',
  sprechbar('Das Ergebnis lag bei +1,5 %.'),
  'Das Ergebnis lag bei plus eins Komma fünf Prozent.'
)

/* Namen, die bis zum 16. September 2026 unübersetzt durchliefen. */
pruefe('Bank of England', sprechbar('die Bank of England'), 'die Bänk of Ingland')
pruefe('WTI wird buchstabiert', sprechbar('WTI stieg'), 'Weh-Teh-Ih stieg')
/*
  Die eigene Adresse ist der eigene Name plus Endung, und beides wird
  englisch gesprochen. „iminvests punkt de" las die Stimme als ein einziges
  deutsches Wort – gemeldet vom Betreiber am 11. August 2026 beim Hören des
  Abschlusssatzes, der ihn jeden Morgen enthält.
*/
pruefe(
  'Webadresse – die Endung wird buchstabiert',
  sprechbar('auf iminvests.de'),
  'auf Ei-Emm Inwests punkt Deh-Eh'
)
pruefe(
  'Fremde Adressen genauso',
  sprechbar('Quelle: reuters.com'),
  'Quelle: reuters punkt Zeh-Oh-Emm'
)
/*
  Zwei Fallen der deutschen Rechtschreibung, beide am 11. August 2026 vom
  Betreiber gehört: „st" am Wortanfang ist /scht/, „W" am Wortanfang ist /v/.
  „Wohl Striet" für Wall Street traf beide auf einmal.
*/
pruefe(
  'Wall Street: kein „Vohl Schtriet" mehr',
  sprechbar('Die Wall Street gibt nach.'),
  'Die Uallstriet gibt nach.'
)
pruefe(
  'Euro Stoxx: kein „Euroschtox" mehr',
  sprechbar('Der Euro Stoxx 50 steigt.'),
  'Der Eurostocks fünfzig steigt.'
)
pruefe(
  'Der eigene Name wird englisch gesprochen',
  sprechbar('Das Marktupdate von IM Invests.'),
  'Das Markt-Appdejt von Ei-Emm Inwests.'
)
/*
  Und die Umschrift darf kein deutsches „im" anfassen. Ein `\bIM\b` ohne
  Gross-/Kleinschreibung hätte genau das getan – deshalb steht die Probe hier
  und nicht nur die Regel dort.
*/
pruefe(
  'Das deutsche „im" bleibt unberührt',
  sprechbar('Der Kurs stieg im Handel am Vormittag.'),
  'Der Kurs stieg im Handel am Vormittag.'
)
/*
  Seit dem 11. August 2026 gilt die Regel nicht nur für Namen, sondern für
  **alle** englischen Wörter – Anordnung des Betreibers, nachdem er „Boom",
  „Rating" und „Cashflow" deutsch gelesen gehört hatte. Ein Börsentext besteht
  zur Hälfte aus Anglizismen.
*/
pruefe(
  'Anglizismen: zusammengesetzte zuerst',
  sprechbar('Der Cashflow und der Cash-Bestand.'),
  'Der Käschflau und der Käsch-Bestand.'
)
pruefe(
  'Anglizismen im Fließtext',
  sprechbar('Das Rating fällt auf Hold, der Outlook bleibt schwach.'),
  'Das Rejting fällt auf Hohld, der Autluck bleibt schwach.'
)
pruefe(
  'Der eigene Sendungsname ist auch ein Anglizismus',
  sprechbar('Das Marktupdate beginnt.'),
  'Das Markt-Appdejt beginnt.'
)
/*
  Die Gegenprobe ist hier die wichtigere Hälfte: Eine Umschrift, die deutsche
  Wörter anfasst, wäre schlimmer als gar keine.
*/
pruefe(
  'Deutsche Wörter mit englisch aussehenden Silben bleiben stehen',
  sprechbar('Die Chipindustrie meldet Wachstum, der Bootsbau auch.'),
  'Die Chipindustrie meldet Wachstum, der Bootsbau auch.'
)
pruefe(
  'Uhrzeit verbraucht ein folgendes „Uhr“',
  sprechbar('Um 01:22 Uhr lief die Meldung.'),
  'Um ein Uhr zweiundzwanzig lief die Meldung.'
)
pruefe('Datum vor der Zahlregel', sprechbar('der 7. August'), 'der siebte August')

/*
  Die Beugung der Ordnungszahl.

  Geschrieben steht überall „9. August“, und wer liest, ergänzt die Endung im
  Kopf. Eine Stimme tut das nicht: Bis zum 10. August 2026 sprach die Folge
  „am neunte August“. Gemeldet hat es der Betreiber, nicht eine Prüfung – die
  hier steht deshalb.
*/
pruefe('Dativ: am → neunten', sprechbar('am 9. August'), 'am neunten August')
pruefe('Dativ: vom → neunten', sprechbar('vom 9. August'), 'vom neunten August')
pruefe(
  'Dativ: seit dem → neunten',
  sprechbar('seit dem 9. August'),
  'seit dem neunten August'
)
pruefe('Dativ: bis zum → ersten', sprechbar('bis zum 1. August'), 'bis zum ersten August')
pruefe('Akkusativ: den → dritten', sprechbar('den 3. August'), 'den dritten August')
pruefe('Genitiv: des → achten', sprechbar('des 8. August'), 'des achten August')
pruefe('Nominativ: der → neunte', sprechbar('der 9. August'), 'der neunte August')
pruefe('ohne Artikel: neunter', sprechbar('Stand 9. August'), 'Stand neunter August')
pruefe(
  'zwei Tage vor einem Monat gehören zusammen',
  sprechbar('vom 28. und 29. Juli'),
  'vom achtundzwanzigsten und neunundzwanzigsten Juli'
)
pruefe('Quartal ist sächlich, Dativ', sprechbar('im 2. Quartal'), 'im zweiten Quartal')
pruefe(
  'Quartal ist sächlich, Nominativ',
  sprechbar('das 3. Quartal'),
  'das dritte Quartal'
)
pruefe('Ordnungszahl mit Endung', ordnungszahl(9, 'en'), 'neunten')
pruefe('Ordnungszahl ohne Artikel', ordnungszahl(9, 'er'), 'neunter')
pruefe(
  'Klammern werden zu Einschüben',
  sprechbar('bei 100 Punkten (+0,5 %)').includes('('),
  false
)

/* ------------------------------------------- Kapitelnamen aus Überschriften */

/*
  Die drei Fälle, an denen es am 16. September 2026 aufgefallen ist – wörtlich
  die Überschriften der Ausgabe vom 30. Juli. In den Kapitelmarken und in
  jeder Folgenbeschreibung stand daraus: „Öl springt 7", „Heute", „Wall
  Street".

  Feste Sätze statt der jüngsten Ausgabe: Die wechselt täglich, und eine
  Prüfung, die morgen einen anderen Stoff bekommt, prüft nicht diesen Fehler.
*/
pruefe(
  'Dezimalkomma trennt nicht',
  kernDerUeberschrift(
    'Öl springt 7,9 Prozent auf 90,74 Dollar – nach 16 Prozent Verlust'
  ),
  'Öl springt 7,9 Prozent auf 90,74 Dollar'
)
pruefe(
  'eine Rubrik vor dem Doppelpunkt ist kein Kern',
  kernDerUeberschrift('Heute: Bank of England, BIP-Schnellmeldungen und Apple'),
  'Heute: Bank of England, BIP-Schnellmeldungen'
)
pruefe(
  'ein Ort vor dem Doppelpunkt ebenso wenig',
  kernDerUeberschrift('Wall Street: schwerster Tag seit April 2025, Renditen hoch'),
  'Wall Street: schwerster Tag seit April 2025'
)
/* Die Gegenprobe: Wo der Teil vor dem Trenner trägt, bleibt es dabei. */
pruefe(
  'ein tragender Kern wird weiter abgetrennt',
  kernDerUeberschrift('Fed hält die Zinsen mit 9 zu 3 – drei Stimmen für eine Erhöhung'),
  'Fed hält die Zinsen mit 9 zu 3'
)
pruefe(
  'Satzkomma trennt weiterhin',
  kernDerUeberschrift('Microsoft springt, Meta fällt – zwei Berichte, ein Abend'),
  'Microsoft springt'
)
pruefe(
  'kein Satzzeichen am Ende',
  /[,;:–—-]$/.test(
    kernDerUeberschrift('Heute: Bank of England, BIP-Schnellmeldungen und Apple')
  ),
  false
)

/* ----------------------------------------------------------- Die Folge */

pruefe('30.07. ist Folge 1', folgennummer('2026-07-30'), 1)
pruefe('06.08. ist Folge 6', folgennummer('2026-08-06'), 6)
pruefe('07.08. ist Folge 7', folgennummer('2026-08-07'), 7)
pruefe('10.08. (Montag) ist Folge 8', folgennummer('2026-08-10'), 8)

/*
  Seit dem 29.11.2026 ist der Podcast eingestellt. Bis dahin las dieser Teil
  die jeweils jüngste Ausgabe – und hielt damit die Nachrichten auf: Am
  03.12.2026 verwarf `nachrichten.yml` die Ausgabe, weil im Sprechtext eines
  Podcasts, den es nicht mehr gibt, „STAR50“ stand. Geprüft wird deshalb die
  letzte Ausgabe, aus der noch eine Folge entstand; die Regeln des
  Sprechtexts bleiben so bewacht, ohne die Nachrichten an sie zu binden.
*/
const dateien = readdirSync('data/editions').filter((n) =>
  /^\d{4}-\d{2}-\d{2}\.ts$/.test(n)
)
const juengste = dateien.includes('2026-11-29.ts')
  ? '2026-11-29.ts'
  : dateien.sort().at(-1)!
const { edition } = (await import(pathToFileURL(`data/editions/${juengste}`).href)) as {
  edition: DailyEdition
}
const folge = baueFolge(edition)

/*
  Der KI-Hinweis steht **hinter** der Begrüßung – seit dem 20. August 2026.

  Vom 17. bis zum 20. August stand er davor, und diese Prüfung verlangte das
  auch so. Der Betreiber hat es beanstandet: „Dann schreckt das nicht ganz so
  ab." Ein Podcast hat drei Sekunden, um jemanden zu halten; Kleingedrucktes
  in diesen drei Sekunden kostet genau die Hörer, die der Hinweis erreichen
  soll.

  Geprüft wird deshalb weiter die **Reihenfolge** und nicht bloß, dass beides
  vorkommt – nur andersherum als vorher. Und zusätzlich, dass der Hinweis
  früh kommt: Ans Ende gehört er ebenso wenig, weil sich bis dahin jeder eine
  Meinung gebildet hat.
*/
pruefe(
  'Sprechtext beginnt mit der Begrüßung',
  folge.sprechtext.startsWith(
    'Guten Morgen und herzlich willkommen zum Markt-Appdejt von Ei-Emm Inwests.'
  ),
  true
)

const hinweisAb = folge.sprechtext.indexOf('Bevor es losgeht, ein Hinweis:')
pruefe('Der KI-Hinweis steht im Sprechtext', hinweisAb >= 0, true)

/*
  „Vor der ersten Meldung" wird an der Begrüßung gemessen und nicht an einer
  Zeichenzahl: Die Begrüßung endet mit dem Satz über den Tag, und der ist mal
  hundertzehn und mal hundertsechzig Zeichen lang. Eine feste Grenze wäre an
  manchen Tagen erfüllt und an anderen nicht, ohne dass sich etwas geändert
  hätte.
*/
const ersterAbsatz = folge.sprechtext.split('\n\n')[1] ?? ''
pruefe(
  'Der Hinweis ist der zweite Absatz, also vor der ersten Meldung',
  ersterAbsatz.startsWith('Bevor es losgeht, ein Hinweis:'),
  true
)
pruefe(
  'Sprechtext endet auf „viel Erfolg.“',
  folge.sprechtext.endsWith('viel Erfolg.'),
  true
)
/*
  Die Marke heißt **IM Invests**, nicht „IM Investments".

  Bis zum 9. August 2026 stand die längere Form an vier Stellen, darunter in
  Begrüßung und Abschluss jeder Folge – sie wurde also jeden Morgen zweimal
  laut ausgesprochen. Aufgefallen ist es dem Betreiber beim Hören einer
  Probe, nicht beim Lesen des Codes: Der falsche Name sieht plausibel aus,
  weil er wie eine ausgeschriebene Fassung des richtigen wirkt.

  Genau deshalb steht hier eine Prüfung und nicht nur eine Korrektur. Ein
  Name, der sich von selbst „vervollständigt", kommt zurück.
*/
pruefe(
  'Sprechtext nennt nirgends „IM Investments"',
  /IM Investments/.test(folge.sprechtext),
  false
)
/*
  Kein Fazit, keine Einordnung – seit dem 16. September 2026.

  Der Betreiber hat verlangt, dass in der Folge **nichts erklärt** wird,
  sondern nur die Nachrichten des Tages kommen. Damit fiel beides weg: der
  `whyItMatters`-Satz aus jedem Absatz und das Fazit, das ihn für die
  wichtigste Meldung ein zweites Mal vortrug.

  Beide Prüfungen stehen hier als Paar. Die erste allein ließe sich dadurch
  erfüllen, dass jemand nur die Überschrift „Bleibt das Fazit" streicht und
  den Satz stehen lässt.
*/
pruefe('kein Fazit-Absatz mehr', folge.sprechtext.includes('Bleibt das Fazit'), false)
pruefe(
  'keine Einordnung im Sprechtext',
  [...edition.top, ...edition.further].some((item) =>
    folge.sprechtext.includes(sprechbar(item.whyItMatters))
  ),
  false
)
pruefe('kein Kapitel „Fazit"', folge.kapitel.includes('Fazit'), false)
pruefe('keine Ziffern im Sprechtext', /\d/.test(folge.sprechtext), false)
/* Der 25.10.2026: „Anfang der 2030er Jahre" ließ Ziffern stehen. */
pruefe(
  'Jahrzehnte werden gesprochen',
  sprechbar(
    'Die Produktion soll Anfang der 2030er Jahre starten, wie in den 90er-Jahren.'
  ),
  'Die Produktion soll Anfang der zweitausenddreißiger Jahre starten, wie in den neunziger-Jahren.'
)
pruefe('keine Klammern im Sprechtext', /[()]/.test(folge.sprechtext), false)
pruefe('kein Prozentzeichen im Sprechtext', folge.sprechtext.includes('%'), false)
pruefe('Titel ohne Datum', /\d{1,2}\.\s*(August|Juli)/.test(folge.titel), false)
pruefe('Titel ohne „Marktupdate“', folge.titel.includes('Marktupdate'), false)
pruefe('Titel ohne Gedankenstrich', /[–—]/.test(folge.titel), false)
pruefe('mindestens drei Kapitel', folge.kapitel.length >= 3, true)
pruefe('erstes Kapitel ist die Begrüßung', folge.kapitel[0], 'Begrüßung und Überblick')
pruefe(
  'Beschreibung trägt den KI-Hinweis',
  folge.beschreibung.includes('automatisiert mit KI-Werkzeugen'),
  true
)

/*
  Der Hinweis muss **gesprochen** werden, nicht nur dastehen.

  Bis zum 17. August 2026 stand er ausschließlich in der Beschreibung. Wer
  eine Folge in einer Podcast-App hört – im Auto, beim Laufen –, sieht die
  Beschreibung nie. Genau dort entsteht der Eindruck, ein Mensch spreche, und
  genau dort war der Hinweis nicht.

  Geprüft wird beides: dass er im Sprechtext steht und dass er **früh** steht.
  Ein Hinweis auf eine erzeugte Stimme nach fünf Minuten Zuhören kommt zu
  spät; bis dahin hat sich jeder eine Meinung gebildet.

  „Früh" heißt seit dem 20. August: der zweite Absatz, hinter der Begrüßung
  (siehe oben). Vorher stand hier eine Grenze von 200 Zeichen – die zählte,
  solange der Hinweis das Erste war, und wurde mit dem Umzug zu einer Zahl
  ohne Bedeutung: Die Begrüßung ist je nach Tagesausgabe verschieden lang.
*/
pruefe(
  'Sprechtext trägt den KI-Hinweis',
  folge.sprechtext.includes('KI-Werkzeugen'),
  true
)
pruefe(
  'Sprechtext nennt die erzeugte Stimme',
  /Stimme.{0,40}künstlich erzeugt/.test(folge.sprechtext),
  true
)
pruefe(
  'Der Hinweis steht vor jeder Meldung',
  folge.sprechtext.indexOf('KI-Werkzeugen') < folge.sprechtext.indexOf('\n\n', hinweisAb),
  true
)

/* ------------------------------------------------------------------
   Der Rechtshinweis wird gesprochen, nicht nur geschrieben.

   Bis zum 25. August 2026 stand er ausschließlich unter der Folge. Das ist
   dieselbe Lücke, die der KI-Hinweis am 17. August hatte, und aus demselben
   Grund gefährlicher als sie aussieht: Wer die Folge in einer App hört, sieht
   die Beschreibung nie und hört fünf Minuten lang Kurse, Zahlen und
   Einordnungen. Genau dort entsteht der Eindruck, hier spreche jemand über
   das, was zu tun ist.

   Geprüft wird deshalb dreierlei – dass er dasteht, dass er die drei Punkte
   wirklich nennt, und dass er unmittelbar hinter dem KI-Hinweis steht.
------------------------------------------------------------------- */

/*
  Gesucht wird die **Konstante**, nicht ihr Wortlaut.

  Bis zum 6. September 2026 stand hier `indexOf('Und noch eins:')`. Als der
  Betreiber den Satz umformulieren ließ – er klang nach Nachtrag statt nach
  Redaktion –, brachen vier Prüfungen auf einmal, obwohl inhaltlich nichts
  fehlte. Ein Test, der an der Wortwahl hängt, verbietet das Feilen am Ton.

  Was hier zählt, ist die **Stellung** des Hinweises und sein **Inhalt**.
  Beides bleibt prüfbar, wenn der Satz sich ändert; der genaue Wortlaut steht
  in der Konstante und braucht keine zweite Fassung im Test.
*/
const rechtAb = folge.sprechtext.indexOf(RECHTSHINWEIS_GESPROCHEN)

pruefe('Sprechtext trägt den Rechtshinweis', rechtAb >= 0, true)

/*
  Die beiden Punkte einzeln – und nicht als ein Vorkommen von „Anlageberatung".

  Bis zum 27. August 2026 waren es drei; der mittlere lautete „keine Empfehlung,
  etwas zu kaufen oder zu verkaufen". Der Betreiber hat ihn gestrichen: Die
  Aufzählung ließ Lücken – wer „Aktie" nennt, hat Anleihen und Fonds nicht
  genannt – und klang umständlich. „Keine Anlageberatung" ist der Oberbegriff
  und deckt die Empfehlung mit ab.

  Geprüft werden deshalb zwei Aussagen, und zwar **einzeln**: Ein Hinweis, der
  nur eine von beiden nennt, erfüllt seinen Zweck nicht. Wer den Satz später
  weiter kürzt, soll hier anstoßen und nicht erst bei jemandem, der sich darauf
  verlassen hat.
*/
pruefe(
  'Er nennt: keine Anlageberatung',
  /keine Anlageberatung/.test(folge.sprechtext),
  true
)
/*
  Die Haftung, in beiden gebräuchlichen Wendungen. „haften wir nicht" und
  „übernehmen wir keine Haftung" sagen dasselbe; welche dasteht, ist eine
  Frage des Tons und keine der Aussage. Was der Test verhindern soll, ist der
  Satz **ohne** den Punkt – nicht der Satz mit anderer Wortstellung.
*/
pruefe(
  'Er nennt: keine Haftung',
  /(haften wir nicht|übernehmen wir keine Haftung|keine Haftung)/.test(folge.sprechtext),
  true
)

/*
  Und die Gegenprobe zur Kürzung selbst: Die alte Aufzählung darf nicht
  zurückkommen. Ohne diese Zeile wäre das Streichen eine Absicht ohne Halt –
  die nächste Erweiterung schriebe sie wieder hinein, und niemand merkte es.
*/
pruefe(
  'Die gestrichene Aufzählung ist nicht zurück',
  /zu kaufen oder zu verkaufen|Kauf- oder Verkaufsempfehlung/.test(folge.sprechtext),
  false
)

/*
  Und die Stelle: unmittelbar hinter dem KI-Hinweis, im selben Absatz.

  „Im selben Absatz" wird daran gemessen, dass zwischen beiden **kein**
  Absatzumbruch liegt. Das ist keine Kosmetik: Ein Absatzumbruch ist im
  fertigen Ton eine Pause von 0,95 s, und die Pausen tragen die Kapitelmarken
  (`podcast-erzeugen.yml`). Wer hier einen Umbruch einzieht, ändert die
  Aufnahme und nicht nur den Quelltext.
*/
pruefe('Der Rechtshinweis steht hinter dem KI-Hinweis', rechtAb > hinweisAb, true)
pruefe(
  'und im selben Absatz – kein Umbruch dazwischen',
  folge.sprechtext.slice(hinweisAb, rechtAb).includes('\n\n'),
  false
)

/*
  Die Gegenprobe, die den Sinn der Reihenfolge festhält.

  Beides gehört vor die erste Meldung. Stünde der Rechtshinweis irgendwo im
  Text – etwa am Ende –, wären alle Prüfungen oben erfüllt und der Zweck
  verfehlt: Nach fünf Minuten hat sich jeder längst eine Meinung gebildet.
*/
pruefe(
  'Der Rechtshinweis steht noch im zweiten Absatz, also vor der ersten Meldung',
  rechtAb < folge.sprechtext.indexOf('\n\n', hinweisAb),
  true
)

/*
  Und die Gegenprobe, die den eigentlichen Fehler festhält.

  Der Hinweis behauptete bis zum 17. August 2026, jede Folge werde „vor der
  Veröffentlichung von einem Menschen inhaltlich geprüft". `podcast-erzeugen.yml`
  schreibt, vertont und veröffentlicht ohne Halt dazwischen – die Zusage traf
  nicht zu, und ein Kommentar im Quelltext hatte das sogar benannt.

  Wer den Halbsatz zurückholt, baut zuerst den Halt in die Kette. Diese
  Prüfung sorgt dafür, dass die Reihenfolge stimmt.
*/
pruefe(
  'Kein Versprechen einer menschlichen Prüfung vor Veröffentlichung',
  /vor der Veröffentlichung von einem Menschen/.test(folge.beschreibung) ||
    /vor der Veröffentlichung von einem Menschen/.test(folge.sprechtext),
  false
)
pruefe(
  'Beschreibung trägt den Haftungshinweis',
  folge.beschreibung.includes('keine Anlageberatung'),
  true
)
pruefe(
  'Beschreibung trägt den Kapitel-Platzhalter',
  folge.beschreibung.includes('[KAPITEL]'),
  true
)
/*
  Die Grenze kommt aus `lib/sprechfassung.ts`, nicht als Zahl hierher.

  Hier stand `<= 740`. Wer das Zielfenster verschiebt, ändert die
  Kürzungsschleife dort – und diese Prüfung schlüge weiter an 740 an, also an
  einer Grenze, die niemand mehr meint. Dieselbe Bauart hat am 16. August 2026
  eine Tagesausgabe gekostet.
*/
pruefe(
  `Wortzahl unter der Obergrenze (${WORTZIEL_MAX})`,
  folge.wortzahl <= WORTZIEL_MAX,
  true
)

/*
  Die Grenze hält auch bei langen Meldungen – der Fall vom 16.10.2026.

  Fünf Meldungen mit je rund 120 Wörtern: Vier davon ergaben 500 Wörter, und
  die ganze Ausgabe blieb stehen. Diese Prüfung legt der Folge genau so
  etwas vor. Ohne die Satzkürzung in `baueFolge` schlägt sie an.
*/
const satz = (n: number) =>
  `Meldung ${n} nennt hier einen vollständigen Satz mit genau zwanzig Wörtern, damit die Länge der Absätze sicher bekannt und gut zählbar bleibt.`
const lang = (item: (typeof edition.top)[number]) => ({
  ...item,
  summary: Array.from({ length: 6 }, (_, i) => satz(i + 1)),
})
const langeFolge = baueFolge({
  ...edition,
  top: edition.top.map(lang),
  further: edition.further.map(lang),
})
pruefe(
  `Fünf lange Meldungen bleiben unter ${WORTZIEL_MAX} Wörtern`,
  langeFolge.wortzahl <= WORTZIEL_MAX,
  true
)
pruefe(
  'und jede gesprochene Meldung behält ihren ersten Satz',
  langeFolge.sprechtext.split(/\n\n+/).filter((a) => a.includes('Meldung eins')).length >=
    4,
  true
)

/*
  Und die Untergrenze wird **gemeldet, nicht erzwungen**.

  Gekürzt wird durch Weglassen, verlängert würde durch Erfinden. Eine Ausgabe
  mit wenig Stoff ergibt eine kurze Folge, und das ist gewollt. Die Prüfung
  sagt es trotzdem – sonst fällt niemandem auf, wenn es zur Regel wird.
*/
if (folge.wortzahl < WORTZIEL_MIN) {
  console.log(
    `HINW Wortzahl ${folge.wortzahl} unter dem Zielfenster (${WORTZIEL_MIN}). ` +
      'Kein Fehler – die Ausgabe gab nicht mehr her.'
  )
}

/*
  Die harte Untergrenze, an der etwas kaputt wäre.

  Unter `WORTZAHL_KAPUTT` ist es keine Folge mehr, sondern eine Meldung – dann
  hat die Kürzungsschleife zu viel weggenommen oder die Ausgabe ist leer.

  Die Zahl stand bis zum 25. September 2026 als `300` genau hier, als einzige
  der vier Grenzen ohne Namen. Am 16. September wurde die Folge kürzer
  (Einordnung raus, Nutzerwunsch), am 25. fiel eine ganz normale Ausgabe mit
  295 Wörtern durch, und die Tagesausgabe blieb liegen. Die Begründung für
  die neue Zahl steht bei `WORTZAHL_KAPUTT`; hier steht nur noch der Name.
*/
pruefe(
  `Wortzahl über der harten Untergrenze (${WORTZAHL_KAPUTT})`,
  folge.wortzahl > WORTZAHL_KAPUTT,
  true
)

/*
  Und die Gegenprobe: Die Grenze muss die kaputte Folge auch wirklich fangen.

  Eine Absicherung, die nie anschlägt, sieht aus wie Ruhe. Vorgelegt wird
  deshalb dieselbe Ausgabe ohne eine einzige Meldung – übrig bleiben
  Begrüßung, Hinweise und Abschied. Das ist der Fall, für den die Zahl da ist.
*/
{
  const leer = baueFolge({ ...edition, top: [], further: [] })
  pruefe(
    `Eine Folge ohne Meldungen fällt durch (${leer.wortzahl} Wörter)`,
    leer.wortzahl <= WORTZAHL_KAPUTT,
    true
  )
}

/* ------------------------------------------------------------------
   Die Wortgrenzen stehen an einer Stelle – geprüft, nicht gehofft.

   Bis zum 17. August 2026 standen sie an dreien: als Konstanten in
   `lib/sprechfassung.ts`, als Zahlen im Erzeugungsskript und als Zahl in
   dieser Datei. `WORTZIEL_MIN` war dabei gar nicht benutzt – der Linter hat
   es als unbenutzte Variable gemeldet, und das war der einzige Hinweis.

   Wer das Fenster verschiebt, ändert die Kürzungsschleife und lässt Skript und
   Prüfung auf den alten Zahlen stehen. Dieselbe Bauart hat am 16. August eine
   Tagesausgabe gekostet: zwei Grenzen für dieselbe Zeichenkette, 165 gegen 160.
------------------------------------------------------------------- */

{
  /*
    Die Zahlen kommen aus den Konstanten, nicht aus dieser Datei.

    Bis zum 25. September 2026 stand hier `/\b(710|740)\b/` – die Prüfung
    gegen die Doppelung war selbst eine. Als `WORTZIEL_MIN` auf 320 wechselte,
    suchte sie nach einer 710, die es nirgends mehr gibt, und hätte eine neu
    eingetippte 320 im Skript anstandslos durchgelassen. Genau der Fall, den
    sie verhindern soll.
  */
  const skript = readFileSync('scripts/podcast-folge-erzeugen.ts', 'utf8')
  const ohneKommentare = skript.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')

  const zahlen = [WORTZIEL_MIN, WORTZIEL_MAX, WORTZAHL_KAPUTT]
  const doppelt = zahlen.filter((n) => new RegExp(`\\b${n}\\b`).test(ohneKommentare))

  pruefe(
    `Das Erzeugungsskript nennt die Grenzen nicht als eigene Zahlen (${zahlen.join(', ')})`,
    doppelt,
    []
  )
  pruefe(
    'Es bezieht sie aus lib/sprechfassung.ts',
    ohneKommentare.includes('WORTZIEL_MIN') && ohneKommentare.includes('WORTZIEL_MAX'),
    true
  )
  pruefe('Das Fenster ist nicht leer', WORTZIEL_MIN < WORTZIEL_MAX, true)
  pruefe(
    'Die harte Untergrenze liegt unter dem Zielfenster',
    WORTZAHL_KAPUTT < WORTZIEL_MIN,
    true
  )
}

/* ------------------------------------------------------- Der Satzrhythmus */

/*
  Der Fall vom 27. September 2026: „langweilig, monoton". Gemessen war es
  nicht die Stimme, sondern der Text – und zwar so deutlich, dass es niemandem
  hätte entgehen dürfen. Diese Prüfungen halten beide Richtungen fest.

  Das Gerüst wird nicht mitgezählt: `satzrhythmus` überspringt Begrüßung,
  Hinweise und Abschied. Sonst schönte das feste Vorspann-Deutsch den
  Rhythmus, den der Agent tatsächlich schreibt.
*/
const geruest = (meldungen: string) =>
  ['Guten Morgen.', 'Ein Hinweis.', meldungen, 'Bis morgen.'].join('\n\n')

{
  /* So klang es: ein Satz von 30 Wörtern, mit Semikolon, kein kurzer dabei. */
  const lang =
    'Die Huthi-Miliz griff nach Angaben der Agentur am Samstag die ' +
    'saudi-arabische Hauptstadt Riad mit mehreren Drohnen an und traf dabei ' +
    'auch Anlagen im Umland; der Sicherheitsrat verurteilte die Angriffe.'
  const r = satzrhythmus(geruest(lang))
  pruefe('ein einziger langer Satz zählt als lang', r.langeAnteil, 1)
  pruefe('und als nicht kurz', r.kurzeAnteil, 0)
  pruefe('das Semikolon wird gezählt', r.geklebt, 1)
  pruefe('das Gerüst zählt nicht mit', r.anzahl, 1)
}

{
  /* Und so soll es klingen: derselbe Inhalt, in Sätzen mit Luft dazwischen. */
  const rhythmisch =
    'Drohnen trafen Riad. Die Huthi-Miliz griff die saudi-arabische ' +
    'Hauptstadt am Samstag an, nach Angaben der Agentur mit mehreren ' +
    'Flugkörpern. Der Sicherheitsrat verurteilte die Angriffe.'
  const r = satzrhythmus(geruest(rhythmisch))
  pruefe('drei Sätze statt einem', r.anzahl, 3)
  pruefe('ein Drittel davon ist kurz', r.kurzeAnteil > 0.3, true)
  pruefe('keiner ist zu lang', r.langeAnteil, 0)
  pruefe('und kein Semikolon mehr', r.geklebt, 0)
}

/*
  Die Gegenprobe an der Wirklichkeit. Ohne sie wäre nur bewiesen, dass die
  Messung an ausgedachten Sätzen rechnet – nicht, dass sie den gemeldeten Fall
  gefunden hätte.

  Genommen wird die jüngste Ausgabe im Bestand. Die Behauptung ist nicht „sie
  ist schlecht", sondern: Die Messung liefert überhaupt Zahlen, und die
  Schwellen liegen dort, wo sie etwas unterscheiden.
*/
{
  const r = satzrhythmus(folge.sprechtext)
  pruefe('die echte Folge ergibt Sätze', r.anzahl > 3, true)
  pruefe('und einen Median über null', r.median > 0, true)
  pruefe(
    'die Grenzen liegen sinnvoll',
    [SATZ_KURZ < SATZ_LANG, SATZ_KURZ > 0],
    [true, true]
  )
}

/* Ein leerer Text darf nicht werfen und nichts behaupten. */
pruefe('ein Text ohne Meldungen ergibt null Sätze', satzrhythmus('').anzahl, 0)
pruefe(
  'und teilt nicht durch null',
  satzrhythmus('').kurzeAnteil + satzrhythmus('').langeAnteil,
  0
)

/* ------------------------------------------------ Gerüst gegen Meldungen */

/*
  Der Fall vom 28. September 2026: „viel zu kurz, das Intro und die Aufklärung
  danach gehen genauso lange wie der Podcast."

  **Eine Absicherung, die nie anschlägt, sieht aus wie Ruhe.** Deshalb steht
  hier zuerst der Text, den sie beanstanden *muss* – nachgebaut aus der
  Ausgabe des Tages: vier Meldungen zu rund zwanzig Wörtern.
*/
{
  const duenn = [
    /* 35 Wörter Begrüßung, 39 Hinweise – die echten Längen. */
    'Guten Morgen und herzlich willkommen zum Marktupdate. Heute ist Montag. ' +
      'Die USA weisen Irans Angebot zurück, am Montag sprechen Notenbanker, ' +
      'und Mercedes drosselt die Produktion in Sindelfingen an diesem Morgen.',
    'Diese Folge wurde mit Hilfe künstlicher Intelligenz erzeugt und vor der ' +
      'Veröffentlichung nicht von einem Menschen freigegeben. Sie dient der ' +
      'Information und Finanzbildung, sie ist keine Anlageberatung und keine ' +
      'Empfehlung, irgendetwas zu kaufen oder zu verkaufen.',
    'Die USA weisen Irans Angebot zurück. Teheran habe alle Zugeständnisse im ' +
      'Voraus verlangt.',
    'Am Montag stehen Notenbank-Termine an. Um zwölf Uhr spricht Ramsden, um ' +
      'halb fünf kommt der Index der Dallas Fed.',
    'Mercedes hat die Produktion in Sindelfingen gedrosselt. Die Ursache nennt ' +
      'die Meldung nicht.',
    'Passagiere reichten rund dreiundfünfzigtausend Klagen gegen Fluglinien ' +
      'ein. Welches Land gemeint ist, nennt die Meldung nicht.',
    'Das war das Marktupdate. Alle Themen findest du auf der Website. Bis ' +
      'morgen früh und viel Erfolg.',
  ].join('\n\n')
  const g = folgengewicht(duenn)
  pruefe('die dünne Folge wird gefunden', g.geruest >= g.meldungen, true)
  pruefe('und der Anteil liegt über der Hälfte', g.anteil > 0.5, true)
}

/*
  Die Gegenprobe: dieselbe Messung an der jüngsten Ausgabe im Bestand.

  Die Behauptung ist nicht „sie ist gut", sondern dass die Aufteilung
  aufgeht – Gerüst und Meldungen ergeben zusammen die ganze Folge, und das
  Gerüst bleibt in der Spanne, die über 65 Folgen gemessen wurde (103 bis
  116 Wörter). Wächst es doch einmal, ist die Grenze in
  `scripts/nachrichten-erzeugen.ts` falsch geworden und muss es erfahren.
*/
{
  const g = folgengewicht(folge.sprechtext)
  pruefe(
    'Gerüst und Meldungen ergeben die ganze Folge',
    g.geruest + g.meldungen,
    folge.wortzahl
  )
  pruefe(
    'das Gerüst bleibt bei rund 110 Wörtern',
    g.geruest >= 95 && g.geruest <= 125,
    true
  )
  pruefe(
    'und der Anteil passt dazu',
    Math.abs(g.anteil - g.geruest / folge.wortzahl) < 1e-9,
    true
  )
}

/* Ein leerer Text darf auch hier nicht werfen. */
pruefe('ohne Text keine Meldungen', folgengewicht('').meldungen, 0)
pruefe('und kein Anteil', folgengewicht('').anteil, 0)

/* --------------------------------------------- Die Kürzel im Sprechtext */

/*
  Der zweite Teil derselben Meldung: „viele Aussprachefehler". In der Folge des
  Tages standen fünf, und `verdaechtigeAnglizismen` fand keinen einzigen.
  Diese Prüfung hält fest, dass sie die Klasse jetzt sieht.
*/
pruefe(
  'Kürzel ohne Umschrift werden gemeldet',
  verdaechtigeAnglizismen('laut dpa-AFX die Daten, PCE, und ASML'),
  ['AFX', 'ASML', 'PCE']
)
pruefe(
  'bekannte deutsche Kürzel nicht',
  verdaechtigeAnglizismen('Der DAX, die EZB, ein ETF und KI in der USA'),
  []
)
pruefe(
  'und was eine Umschrift hat, taucht nicht mehr auf',
  verdaechtigeAnglizismen(sprechbar('laut dpa-AFX die US-Daten, PCE, und ASML')),
  []
)

console.log(
  gescheitert === 0
    ? '\nAlle Pruefungen bestanden'
    : `\n${gescheitert} Pruefung(en) fehlgeschlagen`
)
process.exit(gescheitert === 0 ? 0 : 1)

/*
  Der Melder für unbehandelte Anglizismen.

  Er ist ausdrücklich ein Hinweis und kein Urteil – deshalb prüft der Test
  beide Richtungen, und die zweite ist die wichtigere: Ein Melder, der jeden
  Tag harmlose deutsche Wörter anzeigt, wird nach einer Woche überlesen. Das
  ist dieselbe Rechnung wie beim roten Lauf, der zum Rauschen wird.
*/
pruefe(
  'Meldet, was englisch aussieht und keine Umschrift hat',
  verdaechtigeAnglizismen(
    'Das Onboarding beim Pitch; der Payment-Anbieter meldet Growth.'
  ),
  ['Growth', 'Onboarding', 'Payment', 'Pitch']
)
pruefe(
  'Schweigt bei deutschen Wörtern auf -ling',
  verdaechtigeAnglizismen('Im Frühling kaufte der Zwilling ein Haus, der Lehrling auch.'),
  []
)
pruefe(
  'Schweigt bei Wachstum, Reichtum und einem Mythos',
  verdaechtigeAnglizismen('Wachstum, Reichtum und ein Mythos.'),
  []
)
/*
  Und die Probe, auf die es wirklich ankommt: Was die Tabelle bereits
  umschreibt, darf der Melder nicht mehr anzeigen – sonst meldet er jeden Tag
  dieselben Wörter und wird genau dadurch wertlos.
*/
pruefe(
  'Schweigt bei allem, was die Tabelle schon umschreibt',
  verdaechtigeAnglizismen(
    sprechbar('Das Rating, der Cashflow, das Marktupdate, der Outlook.')
  ),
  []
)
