# Brain Music — Focus Studio

Eine moderne Focus-Music-App: kuratierte Deep-Work-Sammlungen, ein präziser Fokus-Timer
und ein Player, der sich wie ein ruhiges Musik-Studio anfühlt.

Kein Build-Schritt, keine Abhängigkeiten — reines HTML, CSS und JavaScript.

## Starten

```bash
# im Projektordner
python3 -m http.server 8000
# → http://localhost:8000
```

Alternativ jeden anderen statischen Server verwenden (z. B. `npx serve`).
Über `file://` funktionieren Musikwiedergabe und Service Worker nicht zuverlässig.

## Funktionen

| Bereich | Details |
| --- | --- |
| **Fokus-Timer** | Presets (15/25/50 Min), Start/Pause/Reset, Ring-Fortschritt im Fokus-Modus, Tagesziel mit Serie |
| **Fokus-Modus** | Vollbild-Timer mit ruhiger Atmosphäre und Direktsteuerung für die Musik |
| **Sammlungen** | 6 kuratierte Stimmungen (Deep Work, Lo-Fi Sessions, Ambient Space, Night Drive, Creative Flow, Pulse) + dynamische Favoriten-Sammlung |
| **Eigene Playlists** | Erstellen, umbenennen, Titel hinzufügen/entfernen, löschen — inkl. Migration alter Playlists |
| **Bibliothek** | Echtzeit-Suche, Favoriten- und Genre-Filter, Sortierung nach A–Z / BPM / Beliebtheit |
| **Player** | Vollbild-Player mit Queue, Shuffle, Repeat (alle/einer), Lautstärke, Seek, Media-Session-Steuerung |
| **Statistik** | Fokuszeit heute & Woche, Serie, Sessions, Ziel-Editor und direkt abspielbare Top-Titel |
| **PWA** | Installierbar, Offline-Shell per Service Worker (`v28`), flackerfreier Start (dunkler iOS-Splash für alle Geräte/Orientierungen) |
| **A11y** | Tastatursteuerung, ARIA-Rollen, Fokus-Ringe, `prefers-reduced-motion` |

## Tastatur

| Taste | Funktion |
| --- | --- |
| `Space` | Wiedergabe / Pause |
| `Shift` + `←` / `→` | Vorheriger / nächster Titel |
| `←` / `→` (im Fortschrittsregler) | 5 Sekunden springen (`Shift`: 15 s) |
| `Esc` | Overlay / Modal / Fokus-Modus schließen |

## Projektstruktur

```
index.html           App-Shell, persistente View-Container, Icon-Sprite, Player- & Fokus-Overlay
styles.css           Konsolidiertes, GPU-schonendes Design-System (Tokens, Komponenten, Responsive, A11y)
script.js            Daten, Playback-Engine, Timer, gecachter Router & Views
sw.js                Service Worker v28 (App-Shell & Cover gecacht, Audio bleibt im Netz)
manifest.json        PWA-Manifest
assets/covers/       Cover der kuratierten Sammlungen (900 × 900)
assets/covers/thumbs/ Vorschaubilder für Listen & Karten (96 px, 200 px)
assets/icons/        App-Icons (192/384/512 inkl. maskable, Apple Touch, Favicon)
assets/splash/       Dunkle iOS-/iPadOS-Startbilder (#0a0908) inkl. generischer Fallbacks
```

## Speicherung

Alle Daten liegen lokal im Browser (`localStorage`):

- `bm.playlists.v1` — eigene Sammlungen
- `bm.likes.v1` — Favoriten
- `bm.settings.v1` — Lautstärke, Preset, Ziel
- `bm.stats.v1` — Fokusminuten pro Tag, Sessions, Wiedergabezähler
- `bm.durations.v1` — gelernte Track-Längen bereits abgespielter Titel
- `bm.recent.v1` — zuletzt gehört
- `bm.timer.v1` — laufende oder pausierte Fokus-Session

Bestehende Playlists aus der früheren Version (`musicAppPlaylists`) werden beim ersten
Start automatisch übernommen.

## Performance-Architektur

- **Persistente Views ohne Neuaufbau:** Jeder Hauptreiter (`Fokus`, `Sammlungen`,
  `Bibliothek`, `Statistik`) behält sein eigenes DOM-Element. Ein Tab-Wechsel blendet nur
  um (`hidden`), erhält die Scroll-Position und baut keine 2.000+ Knoten neu auf.
- **0-ms-Klickreaktion & O(1)-DOM-Sync:** Klicks auf Track-Zeilen, Stimmungs-Karten und
  Playlists aktualisieren nur die betroffene Zeile/Karte und starten `audio.play()` ohne
  künstliche Fade-Verzögerung direkt in derselben Nutzergeste.
- **Verbindungs-Vorwärmung & Metadaten-Preload:** `preconnect` zu Dropbox im `<head>` plus
  automatisches Vorladen der Metadaten des Folgetitels (`preload="metadata"`), sobald der
  aktuelle Track stabil läuft. Visueller Lade-Indikator (rotierender Ring) zeigt aktives
  Buffering sofort an.
- **GPU-schonendes Styling:** Reines CSS-Radial-Gradient-Backdrop ohne teure Echtzeit-SVG-Filter
  (`feTurbulence`) oder großflächige `blur(100px)`-Ebenen; Animationen in geschlossenen Overlays
  sind vollständig pausiert; Scroll-Lock nutzt `overflow: hidden` auf `<html>` ohne Layout-Reflow.

## Updates

Die App aktualisiert sich automatisch über den Service Worker (`brain-music-v28`) — ohne Datenverlust:

- **Netzwerk zuerst mit Timeout-Schutz:** Online lädt die App-Shell frisch vom Server; bei
  träger Verbindung greift nach 2,2 Sekunden sofort der lokale Cache.
- **Unterbricht niemals laufende Musik:** Ist gerade keine Wiedergabe aktiv, übernimmt ein
  Update sofort. Läuft Musik, erscheint ein dezenter Hinweis in der Seitenleiste bzw. unter
  `Statistik`, und das Update wird erst beim Pausieren oder auf Antippen geladen.
- **Timer übersteht Reloads:** Fokus-Sessions werden mit ihrem Wanduhr-Endzeitpunkt gespeichert
  und laufen nach dem Neuladen nahtlos weiter.

## Flackerfreier Start (iOS Home-Screen-App)

Der Start läuft in drei nahtlosen Schritten, ohne weißen Blitz und ohne hartes Umschalten:

1. **System-Splash:** `assets/splash/*` — je Gerätegröße ein Bild mit der Marke auf
   `#0a0908`, in **Hoch- und Querformat** (50 Links, jeder mit Breite, Höhe, Pixel-Ratio
   *und* Orientierung; fehlt eines davon, ignoriert iOS das Bild still). Bewusst **ohne**
   generische Catch-all-Links: die gewinnen als letzter Treffer und werden dann selbst
   verworfen — iOS zeichnete dadurch gar keinen Splash. Ohne passendes Bild zeigt iOS Weiß.
2. **Startvorhang:** dieselbe Marke auf demselben `#0a0908`, per Inline-Styles ab dem
   allerersten Paint (unabhängig vom Stylesheet). Die Marke steht sofort — kein
   Einblenden, damit der Übergang Splash → App nahtlos ist.

> **iOS liest die Startbilder nur beim Hinzufügen zum Home-Bildschirm.** Nach jeder
> Änderung an `assets/splash/` oder an den Links muss das Icon entfernt und neu
> hinzugefügt werden — ein Neuladen der Seite genügt nicht. Zusätzlich trägt das
> Manifest eine versionsgebundene Identität (`id`/`start_url` mit `?app=`), damit
> iOS eine bestehende Installation nicht mit ihrer alten Startbild-Entscheidung
> wiederverwendet. Vorher in der App
> **Statistik → Sicherung → Sicherung erstellen** (Text kopieren), nach dem
> Neu-Hinzufügen wieder einspielen; iOS löscht beim Entfernen alle Web-Daten.
3. **Reveal:** frühestens nach 520 ms, spätestens nach 1,6 s, dann ein weicher
   380-ms-Opacity-Cross-Fade in die fertig gerenderte App (Service Worker wird erst
   danach im Idle registriert, damit der Start nicht ruckelt).

## Wiedergabe-Animation

Läuft nur, solange `body.is-playing` gesetzt ist, und schaltet sich bei
`prefers-reduced-motion` automatisch ab:

- **Mini-Player:** Welle aus fünf Balken mit eigenem Takt (3,2–4,6 s) und
  Phasenversatz — langsam und ruhig, passend zu den 60–70-BPM-Tracks. Dazu ein
  sanfter Lichtsaum am Cover und ein Halo am Play-Knopf.
- **Titelzeile:** der Akzentstrich der laufenden Zeile atmet ruhig.
- **Großer Player:** Cover atmet sehr langsam (11 s), darunter ein weicher
  Akzent-Glow, ein Ring läuft alle 7,6 s nach außen; die sieben Balken laufen im
  selben ruhigen Wellen-Rhythmus wie der Mini-Player.
- **Fokus-Ansicht:** kleiner Equalizer neben dem Soundtrack-Label.

Alles rein CSS-basiert (keine zusätzlichen Timer, kein Layout-Umbau außer dem
Wrapper `.mini-text`), Animationen ausschließlich über `transform`/`opacity`.

## Sicherung

Unter **Statistik → Sicherung** lassen sich Playlists, Favoriten, Einstellungen und Statistik
als JSON-Text ausgeben und wieder einspielen. Das ist wichtig, bevor die App vom
Home-Bildschirm entfernt wird: iOS löscht dabei sämtliche Web-Daten der App
(und damit auch die Startbilder-Konfiguration, die iOS sonst hart cacht).

## Updates auf dem iPhone

Die Update-Pille lebt in der Sidebar — die ist auf dem iPhone ausgeblendet. Deshalb:

- **Sichtbarer Banner** `#updateBanner` über der Tab-Bar („Neue Version bereit · jetzt neu laden"),
  sobald der Service Worker eine neue Fassung meldet; Tippen lädt neu.
- **„Nach Update suchen"** (Statistik) prüft jetzt wirklich und lädt bei einem Treffer
  selbstständig neu (kurze Wartezeit, damit der neue Worker aktiv ist).
- Der Shell-Cache wird **0,5 s** nach dem Start revalidiert (statt 2,2 s) und zusätzlich
  beim Wechsel in den Hintergrund (`bm:revalidate`), damit auch ein kurzer Blick in die
  App den Cache auf den neuen Stand bringt.
- **Selbstheilung:** Beim Start vergleicht die Seite ihre `SHELL_VERSION` mit der
  tatsächlich ausgelieferten `sw.js`. Passt sie nicht, lädt die App einmal neu — während
  der Vorhang steht, also unsichtbar, und pro Zielversion nur einmal.

## Start-Diagnose

Unter **Statistik → Start-Diagnose** (aufklappbar) zeigt die App, was iOS beim Kaltstart sieht:
Startmodus (Home-Screen-App oder Browser-Tab), Fenster- und Bildschirmgröße, Pixel-Ratio,
Farbmodus, Anzahl der Startbilder und **welches Startbild zur aktuellen Media-Query passt**
(„KEINES" erklärt einen weißen Splash), außerdem Cache- und Service-Worker-Version.
Praktisch, wenn ein Startbild auf einem bestimmten Gerät nicht greift.

## Hinweise

- Die Audiodateien werden extern gestreamt; ohne Internet pausiert die Musik, der Timer läuft
  weiter und die App-Shell bleibt offline erreichbar.
