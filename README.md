# Brain Music — Focus Studio

Eine moderne Focus-Music-App: kuratierte Deep-Work-Sammlungen, ein eleganter Fokus-Timer,
ein Ambient-Mixer und ein Player, der sich wie ein echtes Musik-Studio anfühlt.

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
| **Fokus-Modus** | Vollbild-Timer mit ruhiger Atmosphäre, Soundtrack-Zeile und Ambient-Chips |
| **Sammlungen** | 6 kuratierte Stimmungen (Deep Work, Lo-Fi Sessions, Ambient Space, Night Drive, Creative Flow, Pulse) aus 79 Titeln |
| **Eigene Playlists** | Erstellen, umbenennen, Titel hinzufügen/entfernen, löschen — inkl. Migration alter Playlists |
| **Bibliothek** | Suche, Genre-Filter, Sortierung nach A–Z / BPM / meistgehört |
| **Player** | Vollbild-Player mit Queue, Shuffle, Repeat (alle/einer), Lautstärke, Seek, Media-Session-Steuerung |
| **Ambient-Mixer** | Regen, Kamin, Café und Wellen — live synthetisiert über die Web-Audio-API |
| **Statistik** | Fokuszeit heute & Woche, Serie, Sessions, Ziel-Editor und meistgehörte Titel |
| **PWA** | Installierbar, Offline-Shell per Service Worker, eigene Icons |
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
index.html           App-Shell, Icon-Sprite, Player- und Fokus-Overlay
styles.css           Design-System (Tokens, Komponenten, Responsive, A11y)
script.js            Daten, Playback-Engine, Timer, Ambient-Engine, Router, Views
sw.js                Service Worker (App-Shell-Cache, Audio bleibt im Netz)
manifest.json        PWA-Manifest
assets/covers/       Cover der kuratierten Sammlungen
assets/icons/        App-Icons (192/384/512 inkl. maskable, Apple Touch, Favicon)
```

## Speicherung

Alle Daten liegen lokal im Browser (`localStorage`):

- `bm.playlists.v1` — eigene Sammlungen
- `bm.likes.v1` — Favoriten
- `bm.settings.v1` — Lautstärke, Preset, Ziel, Ambient-Pegel
- `bm.stats.v1` — Fokusminuten pro Tag, Sessions
- `bm.durations.v1` — bekannte Track-Längen
- `bm.recent.v1` — zuletzt gehört

Bestehende Playlists aus der früheren Version (`musicAppPlaylists`) werden beim ersten
Start automatisch übernommen.

## Hinweise

- Die Audiodateien werden von einer externen Quelle gestreamt; ohne Internet pausiert die
  Musik, der Timer läuft weiter und die App-Shell bleibt offline erreichbar.
- Ambient-Sounds werden lokal erzeugt und benötigen keine Downloads.
