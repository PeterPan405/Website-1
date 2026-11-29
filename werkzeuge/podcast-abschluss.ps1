<#
.SYNOPSIS
    Schließt die Einstellung des Podcasts (29.11.2026) auf dem Rechner ab.

.DESCRIPTION
    Die Cloud-Sitzung hat erledigt, was über GitHub geht: 116 YouTube-Videos
    gelöscht, Register und Momentaufnahme geleert, Feed ohne Folge, 119 MP3
    auf dem Server entfernt, Erzeugung abgeschaltet (PR #642, Lauf
    46308926683). Was übrig ist, braucht den Rechner des Betreibers – vollen
    Netzzugang, den Browser mit seinen Anmeldungen, die lokalen Ordner:

      1. Gegenprobe von außen: Feed leer, alte MP3 antworten nicht mehr.
      2. YouTube: Liegt auf dem Kanal noch ein Video? Mit -Anwenden wird es
         über `podcast-zuruecknehmen.yml` gelöscht (braucht `gh`).
      3. Spotify: Die Sendung selbst hat keine Schnittstelle – das Skript
         öffnet Spotify for Creators, löschen muss der Betreiber.
      4. Lokale Kopien der Folgen (MP3 mit Datumsnamen, `podcast-folge/`).
         Mit -Anwenden gelöscht – angeordnet: „Alte Folgen alle löschen“.
      5. Gedächtnis und Wissen in den Tresor spiegeln.

.NOTES
    **Der Vorlauf ist der Regelfall.** Ohne -Anwenden wird nichts gelöscht,
    nichts angestoßen, nichts kopiert – nur gezeigt. Geschrieben in einer
    Umgebung ohne Windows; „müsste gehen“ ist dort keine Aussage.

.EXAMPLE
    .\werkzeuge\podcast-abschluss.ps1
    .\werkzeuge\podcast-abschluss.ps1 -Anwenden
#>
param(
    [switch] $Anwenden,
    # Wo nach lokalen Kopien gesucht wird. Ohne Angabe: Benutzerordner.
    [string[]] $Suchorte = @($env:USERPROFILE)
)

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$RepoWurzel = Split-Path -Parent $PSScriptRoot
$Repo = 'PeterPan405/Website-1'
$KanalId = 'UCxLlGlfWWX0fP9pnWC7VtNA'
$SpotifyShow = 'https://open.spotify.com/show/033YxQviNJXETJpW2ezG3y'
$offen = New-Object System.Collections.Generic.List[string]

function Abschnitt($t) { Write-Host ''; Write-Host "== $t" -ForegroundColor Cyan }
function Ok($t) { Write-Host "  ok    $t" -ForegroundColor Green }
function Offen($t) { Write-Host "  OFFEN $t" -ForegroundColor Yellow; $offen.Add($t) }

function Status($url) {
    try {
        $r = Invoke-WebRequest -Uri $url -Method Head -UseBasicParsing -TimeoutSec 20
        return [int]$r.StatusCode
    } catch {
        if ($_.Exception.Response) { return [int]$_.Exception.Response.StatusCode }
        return 0
    }
}

if (-not $Anwenden) { Write-Host 'VORLAUF – es wird nichts verändert. Mit -Anwenden ausführen.' -ForegroundColor Magenta }

# ------------------------------------------------------------ 1. Gegenprobe
Abschnitt '1. Feed und Tondateien von außen'
try {
    $feed = (Invoke-WebRequest -Uri 'https://iminvests.de/podcast-audio/feed.xml' -UseBasicParsing -TimeoutSec 20).Content
    $n = ([regex]::Matches($feed, '<item>')).Count
    if ($n -eq 0) { Ok 'feed.xml führt keine Folge.' } else { Offen "feed.xml führt noch $n Folge(n) – podcast-zuruecknehmen.yml mit alle=true erneut starten." }
} catch { Offen "feed.xml nicht lesbar: $($_.Exception.Message)" }

$probe = @('2026-11-28', '2026-11-01', '2026-08-09') | ForEach-Object { "https://iminvests.de/podcast-audio/$_.mp3" }
foreach ($u in $probe) {
    $c = Status $u
    if ($c -eq 200) { Offen "$u antwortet noch mit 200." } else { Ok "$u antwortet mit $c." }
}

# ------------------------------------------------------------ 2. YouTube
Abschnitt '2. YouTube-Kanal'
# Der öffentliche Feed nennt nur die jüngsten 15 Videos. Ist er leer, ist der
# Kanal leer; ist er es nicht, wird gelöscht und danach erneut gefragt.
$ids = @()
try {
    $x = [xml](Invoke-WebRequest -Uri "https://www.youtube.com/feeds/videos.xml?channel_id=$KanalId" -UseBasicParsing -TimeoutSec 20).Content
    $ns = New-Object Xml.XmlNamespaceManager $x.NameTable
    $ns.AddNamespace('a', 'http://www.w3.org/2005/Atom')
    $ns.AddNamespace('yt', 'http://www.youtube.com/xml/schemas/2015')
    foreach ($e in $x.SelectNodes('//a:entry', $ns)) {
        $id = $e.SelectSingleNode('yt:videoId', $ns).InnerText
        $ids += $id
        Write-Host "  noch da: $id  $($e.SelectSingleNode('a:title', $ns).InnerText)"
    }
} catch {
    $c = Status "https://www.youtube.com/feeds/videos.xml?channel_id=$KanalId"
    if ($c -eq 404) { Write-Host '  Kanalfeed 404 – kein öffentliches Video (oder Kanal weg).' } else { Offen "Kanalfeed nicht lesbar ($c): $($_.Exception.Message)" }
}
if ($ids.Count -eq 0) {
    Ok 'Kein öffentliches Video mehr. Privat/nicht gelistet zeigt nur YouTube Studio – wird geöffnet.'
} elseif (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
    Offen "$($ids.Count) Video(s) noch da, aber kein gh – in YouTube Studio löschen: $($ids -join ',')"
} elseif ($Anwenden) {
    gh workflow run podcast-zuruecknehmen.yml -R $Repo -f "videos=$($ids -join ',')"
    Offen "$($ids.Count) Video(s) zum Löschen angestoßen – in fünf Minuten das Skript erneut laufen lassen."
} else {
    Offen "$($ids.Count) Video(s) noch da – mit -Anwenden löschen lassen."
}
if ($Anwenden) { Start-Process "https://studio.youtube.com/channel/$KanalId/videos/upload" }

# ------------------------------------------------------------ 3. Spotify
Abschnitt '3. Spotify'
Write-Host "  Die Folgen fallen heraus, sobald Spotify den leeren Feed liest (Stunden)."
Write-Host "  Die Sendung selbst ($SpotifyShow) hat keine Schnittstelle:"
Write-Host '  Spotify for Creators öffnen, Sendung wählen, in den Einstellungen entfernen.'
if ($Anwenden) { Start-Process 'https://creators.spotify.com/'; Start-Process $SpotifyShow }
Offen 'Spotify-Sendung von Hand löschen (Spotify for Creators).'

# ------------------------------------------------------------ 4. Lokale Kopien
Abschnitt '4. Lokale Kopien der Folgen'
$funde = New-Object System.Collections.Generic.List[System.IO.FileSystemInfo]
foreach ($ort in $Suchorte) {
    if (-not (Test-Path -LiteralPath $ort)) { continue }
    Get-ChildItem -LiteralPath $ort -Recurse -Force -ErrorAction SilentlyContinue -Include '*.mp3' |
        Where-Object { $_.Name -match '^20\d\d-\d\d-\d\d(-\d+)?\.mp3$' -or $_.FullName -match '\\podcast-(folge|audio)\\' } |
        Where-Object { $_.FullName -notmatch '\\node_modules\\' } |
        ForEach-Object { $funde.Add($_) }
    Get-ChildItem -LiteralPath $ort -Recurse -Force -Directory -ErrorAction SilentlyContinue -Filter 'podcast-folge' |
        Where-Object { $_.FullName -notmatch '\\node_modules\\' } |
        ForEach-Object { $funde.Add($_) }
}
if ($funde.Count -eq 0) { Ok 'Keine lokale Kopie gefunden.' }
foreach ($f in $funde) {
    if ($Anwenden) {
        Remove-Item -LiteralPath $f.FullName -Recurse -Force -ErrorAction SilentlyContinue
        Write-Host "  gelöscht: $($f.FullName)"
    } else {
        Write-Host "  würde löschen: $($f.FullName)"
    }
}
if ($funde.Count -gt 0 -and -not $Anwenden) { Offen "$($funde.Count) lokale Kopie(n) – mit -Anwenden löschen. Liste vorher ansehen." }

# ------------------------------------------------------------ 5. Tresor
Abschnitt '5. Gedächtnis und Wissen in den Tresor'
if (Get-Command git -ErrorAction SilentlyContinue) {
    git -C $RepoWurzel pull --ff-only origin main 2>$null | Out-Null
}
$wissen = Join-Path $PSScriptRoot 'wissen-in-vault.ps1'
$geschw = Get-ChildItem -Path (Split-Path -Parent $RepoWurzel) -Recurse -Depth 3 -Filter 'gedaechtnis-abgleich.ps1' -ErrorAction SilentlyContinue | Select-Object -First 1
foreach ($s in @($wissen, $(if ($geschw) { $geschw.FullName }))) {
    if (-not $s -or -not (Test-Path -LiteralPath $s)) { continue }
    Write-Host "  $s"
    if ($Anwenden) { & $s -Anwenden } else { & $s }
}
if (-not $geschw) { Offen 'gedaechtnis-abgleich.ps1 nicht gefunden – im Repo alles-m-gliche- von Hand laufen lassen.' }

# ------------------------------------------------------------ Ergebnis
Abschnitt 'Ergebnis'
if ($offen.Count -eq 0) { Ok 'Nichts mehr offen.' } else { $offen | ForEach-Object { Write-Host "  - $_" -ForegroundColor Yellow } }
Write-Host ''
Write-Host 'Noch zu entscheiden (nicht Teil dieses Skripts): Seite /podcast/ entfernen? Vorlesestimme der Lernseiten behalten?'
