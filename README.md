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
assets/covers/       Cover der kuratierten Sammlungen (900 × 900)
assets/covers/thumbs/ Vorschaubilder für Listen (96 px, 200 px für Retina)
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
- `bm.timer.v1` — laufende oder pausierte Fokus-Session

Bestehende Playlists aus der früheren Version (`musicAppPlaylists`) werden beim ersten
Start automatisch übernommen.

## Mobile Feinschliff

- **Safe Areas:** `viewport-fit=cover` plus `env(safe-area-inset-*)` in `.view`, `.tabbar`,
  `.mini`, `.player`, `.focus-head` und `.overlay` halten Statusleiste, Notch und Home-Indikator frei.
- **Narrow Phones (≤ 460 px):** Hero-Timer und Aktionen stapeln, Karten-Playbuttons sitzen
  oben rechts über dem Cover, Listenzeilen fallen auf vier Spalten zurück.
- **Touch:** `@media (hover: none)` hält alle Playbuttons sichtbar, da es kein Hover gibt.
- **Performance:** Korn- und Aurora-Animationen ruhen auf Touch-Geräten, Bilder laden als
  Thumbnails per `srcset`, der Fortschritt wird per `requestAnimationFrame` aktualisiert.

## Sofortiges Feedback beim Abspielen

Ein Titelklick startet in derselben Geste einen sehr leisen Platzhalterklang
(Brown Noise, 420 Hz Tiefpass). Sobald der Stream bereit ist, blendet er aus und der Track
übernimmt. Titelwechsel werden weich überblendet, statt hart umzuschalten.

## Bedienung auf dem Telefon

- **Fokus-Modus** lässt den Hintergrund stehen: Die Seite wird beim Öffnen fixiert und
  beim Schließen an derselben Stelle wieder freigegeben, iOS-Gummiband inklusive.
  Scrollt der Inhalt nicht in die Höhe, scrollt nur der Inhalt selbst — nie die Seite darunter.
- **Kopf- und Fußzeile** halten Abstand zu Statusleiste und Home-Indikator.
- **Reiterwechsel** sind auf sofort getrimmt: 160-ms-Einblendung statt 500 ms,
  `content-visibility` für lange Listen und vorgeladene Inline-Icons.
- **Cover-Bilder** werden im HTML vorgeladen (sechs Dateien, zusammen ~11 KB) und
  ohne `loading="lazy"` gesetzt. Auf iOS wartet `lazy` sonst bis zum Scrollen,
  was wie ein leerer Kasten wirkt.
- **Track-Dauern** werden höchstens einmal pro Sitzung ermittelt, mit maximal sechs
  Anfragen und erst nach dem ersten Nutzerkontakt. Früher feuerte jeder
  Reiterwechsel bis zu 14 versteckte Audio-Requests gegen Dropbox — das war die
  Hauptursache für Trägheit und ausbleibende Bilder.
- **Hinweise** erscheinen nur noch für Fehler, Offline und Updates. Bestätigungen wie
  „Sammlung erstellt“ oder „Mix gestartet“ entfallen — das sieht man direkt in der App.

## Updates

Die App aktualisiert sich selbst — ohne Löschen, ohne Neuinstallation, ohne Datenverlust.

- **App-Shell „Netzwerk zuerst“:** HTML, CSS und JS kommen online immer frisch vom Server.
  Der Cache greift nur, wenn das Netz fehlt.
- **Service Worker v5:** Eine neue Version installiert sich im Hintergrund, übernimmt sofort
  (`skipWaiting` + `clients.claim`) und meldet sich bei der Seite.
- **Ein Reload, danach nichts:** Die Seite lädt genau einmal neu. Ein Schutz verhindert
  Reload-Schleifen, und eine erste Installation löst nie einen Reload aus.
- **Nie mitten in der Musik:** Läuft gerade ein Track, wartet das Update auf die Pause und
  zeigt das mit einem Hinweis an.
- **Greift auch bei laufender Musik:** Der Neustart wartet nicht auf eine Pause. Wer die
  App nur im Hintergrund schließt, bekäme sonst nie ein Update. Der Zustand wird vorher
  gesichert, der Neustart dauert wenige Zehntelsekunden.
- **`updateViaCache: 'none'`:** Der Browser prüft die Service-Worker-Datei immer am Server
  statt im HTTP-Cache — sonst bliebe ein Deployment unbemerkt.
- **Timer übersteht das Update:** Fokus-Sessions werden mit Endzeitpunkt gespeichert. Nach
  dem Reload (oder nach dem Wegwischen der App) läuft die Session weiter — inklusive der
  Zeit, die die App geschlossen war.
- **Daten bleiben:** Playlists, Favoriten, Statistiken und Einstellungen liegen in
  `localStorage` und werden durch Updates nicht angefasst. Vor jedem Reload wird der
  Zustand zusätzlich hart gesichert.
- **Manuell prüfen:** Im Fokus-Modus unten auf „Version …“ tippen. Praktisch für installierte
  Apps, die lange im Hintergrund lagen. Automatisch geprüft wird beim Start, beim Zurückkehren
  in den Vordergrund und alle 30 Minuten.

## Hinweise

- Die Audiodateien werden von einer externen Quelle gestreamt; ohne Internet pausiert die
  Musik, der Timer läuft weiter und die App-Shell bleibt offline erreichbar.
- Ambient-Sounds werden lokal erzeugt und benötigen keine Downloads.
