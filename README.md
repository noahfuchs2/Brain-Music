# Brain Music — Focus Studio

Eine moderne Focus-Music-App: kuratierte Deep-Work-Sammlungen, ein präziser Fokus-Timer,
ein Ambient-Mixer und ein Player, der sich wie ein ruhiges Musik-Studio anfühlt.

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
| **Fokus-Modus** | Vollbild-Timer mit ruhiger Atmosphäre, Direktsteuerung für Musik und Ambient-Chips |
| **Sammlungen** | 6 kuratierte Stimmungen (Deep Work, Lo-Fi Sessions, Ambient Space, Night Drive, Creative Flow, Pulse) + dynamische Favoriten-Sammlung |
| **Eigene Playlists** | Erstellen, umbenennen, Titel hinzufügen/entfernen, löschen — inkl. Migration alter Playlists |
| **Bibliothek** | Echtzeit-Suche, Favoriten- und Genre-Filter, Sortierung nach A–Z / BPM / Beliebtheit |
| **Player** | Vollbild-Player mit Queue, Shuffle, Repeat (alle/einer), Lautstärke, Seek, Media-Session-Steuerung |
| **Ambient-Mixer** | Regen, Kamin, Café und Wellen — live synthetisiert über die Web-Audio-API, einzeln regelbar & auf Knopfdruck abschaltbar |
| **Statistik** | Fokuszeit heute & Woche, Serie, Sessions, Ziel-Editor und direkt abspielbare Top-Titel |
| **PWA** | Installierbar, Offline-Shell per Service Worker (`v17`), flackerfreier Start (dunkler iOS-Splash für alle Geräte/Orientierungen) |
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
script.js            Daten, Playback-Engine, Timer, Ambient-Engine, gecachter Router & Views
sw.js                Service Worker v17 (App-Shell & Cover gecacht, Audio bleibt im Netz)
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
- `bm.settings.v1` — Lautstärke, Preset, Ziel, Ambient-Pegel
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

Die App aktualisiert sich automatisch über den Service Worker (`brain-music-v17`) — ohne Datenverlust:

- **Netzwerk zuerst mit Timeout-Schutz:** Online lädt die App-Shell frisch vom Server; bei
  träger Verbindung greift nach 2,2 Sekunden sofort der lokale Cache.
- **Unterbricht niemals laufende Musik:** Ist gerade keine Wiedergabe aktiv, übernimmt ein
  Update sofort. Läuft Musik, erscheint ein dezenter Hinweis in der Seitenleiste bzw. unter
  `Statistik`, und das Update wird erst beim Pausieren oder auf Antippen geladen.
- **Timer übersteht Reloads:** Fokus-Sessions werden mit ihrem Wanduhr-Endzeitpunkt gespeichert
  und laufen nach dem Neuladen nahtlos weiter.

## Flackerfreier Start (iOS Home-Screen-App)

Der Start läuft in drei nahtlosen Schritten, ohne weißen Blitz und ohne hartes Umschalten:

1. **System-Splash:** `assets/splash/*` — exakte Bilder je Gerät **plus** vier generische
   Fallbacks (iPhone/iPad, Hoch-/Querformat). Damit zeigt iOS auch auf neuen Geräten,
   bei Display-Zoom, im Querformat und im iPad-Multitasking nie den weißen Standard-Splash.
2. **Startvorhang:** deckendes `#0a0908` mit Inline-Styles ab dem allerersten Paint
   (unabhängig vom Stylesheet), Marke blendet weich ab Frame 0 ein.
3. **Reveal:** frühestens nach 520 ms, spätestens nach 1,6 s, dann ein weicher
   380-ms-Opacity-Cross-Fade in die fertig gerenderte App (Service Worker wird erst
   danach im Idle registriert, damit der Start nicht ruckelt).

## Hinweise

- Die Audiodateien werden extern gestreamt; ohne Internet pausiert die Musik, der Timer läuft
  weiter und die App-Shell bleibt offline erreichbar.
- Ambient-Sounds werden lokal per Web-Audio-API synthetisiert und benötigen keine Downloads.
