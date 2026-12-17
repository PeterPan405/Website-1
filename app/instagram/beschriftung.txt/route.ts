import { allItems, getEdition } from '@/lib/editions'
import { instagramHeute } from '@/lib/instagram-heute'
import { beschriftungTagesnews } from '@/lib/instagram-plan'
import { deckblaetter } from '@/lib/instagram-bild'
import {
  MOTIVE,
  bebildere,
  deckblattMotiv,
  istMarkt,
  kachelnVomVortag,
  motiveVomVortag,
} from '@/lib/instagram-motive'
import { bildnachweis, tagesbild, tageskurs } from '@/lib/instagram-tagesbilder'

/**
 * Der Text unter dem Instagram-Beitrag, als `/instagram/beschriftung.txt`.
 *
 * Er entsteht im selben Bau wie die Kacheln – Beschriftung und Bilder meinen
 * dieselbe Ausgabe, sonst stünden irgendwann die Schlagzeilen von heute unter
 * dem Datum von gestern.
 *
 * Die Form ist die der Tagesbeiträge im Kanal, Zeile für Zeile; sie steht in
 * `lib/instagram-plan.ts` samt Herkunft. Bis zum 11. Oktober 2026 stand hier
 * eine eigene Fassung mit Datum, Anreißer der Website und festen
 * Schlagworten – veröffentlicht wurde sie nie, im Kanal stand eine andere.
 *
 * Gibt es heute keinen Beitrag, steht hier der Grund, damit ein Blick auf die
 * Adresse ihn beantwortet.
 */
export const dynamic = 'force-static'

export async function GET() {
  const stand = instagramHeute()
  /* Die Meldungen derselben Ausgabe – daraus die Einordnung je Kachel. */
  const ausgabe = stand ? await getEdition(stand.datum) : null
  const text =
    stand?.status === 'tagesnews'
      ? beschriftungTagesnews(
          stand.plan,
          bildnachweis(
            stand.datum,
            undefined,
            motivNachweis(stand.datum, stand.plan.kacheln)
          ),
          ausgabe ? allItems(ausgabe) : []
        )
      : `Kein Beitrag. ${stand?.status === 'kein-beitrag' ? stand.grund : 'Es gibt keine Ausgabe.'}`
  return new Response(text, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  })
}

/**
 * Die festen Motive von außen, die heute auf einer Kachel stehen – dieselbe
 * Auswahl wie in `app/instagram/[nr]/route.ts`: nur Kacheln ohne Tagesbild
 * und ohne Kursverlauf, und nur Motive mit `herkunft` (die aus den eigenen
 * Deckblättern geschnittenen brauchen keinen Nachweis).
 */
function motivNachweis(
  datum: string,
  kacheln: { titel: string; text: string }[]
): { stelle: number; urheber: string; lizenz: string }[] {
  const thema = tagesbild(datum, 1)
    ? null
    : deckblattMotiv(kacheln, deckblaetter(), kachelnVomVortag(datum))
  const bilder = bebildere(kacheln, [thema?.id, ...motiveVomVortag(datum)])
  return bilder.flatMap((b, i) => {
    const stelle = i + 2
    if (tagesbild(datum, stelle) || tageskurs(datum, stelle)) return []
    /*
      Ein Markt zeigt nie ein festes Motiv, nur seinen Kurs (`bildart()`).
      Am 17.12.2026 stand unter der Dax-Grafik „Seite 3: gemeinfrei" – der
      Nachweis eines Motivs, das niemand sah.
    */
    if (istMarkt(b.kurs)) return []
    const herkunft = MOTIVE.find((m) => m.id === b.motiv)?.herkunft
    return herkunft
      ? [{ stelle, urheber: herkunft.urheber, lizenz: herkunft.lizenz }]
      : []
  })
}
