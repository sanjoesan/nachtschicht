# Nachtschicht

Straßenrennen als einzelne HTML-Datei. `index.html` öffnen und spielen.

## Aufbau

- `src/spiel.js` Spiel samt three.js (aus dem bisherigen Bündel lesbar formatiert)
- `src/autos.js` Karosserien, Leuchten, Serienfelgen und Verkehrsfahrzeuge
- `src/lampen.js` Scheinwerfer und Rückleuchten
- `src/marken.js` Aufkleber mit erfundenen Marken
- `src/stadt.js` Menschen, Gebäude und Straßenobjekte
- `src/motor.js` Wiedergabe und Überblendung der gerechneten Motorklänge
- `src/motorton.js` gerechnete Motorklänge (erzeugt)
- `tools/motor_sim.c`, `tools/motor_bau.py` Gasdynamik von 20 Motoren; bauen mit
  `cc -O3 -march=native -ffast-math -fno-finite-math-only tools/motor_sim.c -o <Ordner>/motor_sim -lm` und `python3 tools/motor_bau.py <Ordner>`
- `manifest.webmanifest`, `sw.js`, `icon*` App zum Installieren, offline spielbar
- `src/musik.js` sechs Rock- und sieben Hip-Hop-Instrumentals sowie Spielgeräusche
- `src/samples0.js` bis `src/samples2.js` eingebettete Mono-Aufnahmen (22,05 kHz, logarithmisch komprimiert). Zuordnung, Bearbeitung und Quellen in [AUDIO.md](AUDIO.md)
- `src/grafik.js` automatische Grafikstufe und vereinfachte Fernmodelle der Autos
- `android/` Android-App: `android/bau.sh <keystore> <Passwortdatei> <Ziel.apk> <versionCode> <versionName>`, ohne Gradle
- `src/nitro.js` Nitroklang
- `src/pad.js` Controller
- `src/reifen.js` Reifenquietschen, Abrollen, Tunnelhall
- `src/tokio.js` Themen, Höhenprofil, Hängebrücke, Funkturm, Schilder
- `src/tokio_strecken.js` Stadtautobahn aus OpenStreetMap (erzeugt)
- `src/stadt_strecken.js` Stadtstraßen aus OpenStreetMap (erzeugt)
- `tools/` erzeugt die Strecken neu

Bauen: `python3 build.py` (braucht Python und Node, holt esbuild über npx).

## Streckendaten

Alle 56 Strecken (`src/tokio_strecken.js`, `src/stadt_strecken.js`) basieren auf OpenStreetMap.

Reifenquietschen: „Car tire squeal skid loop“ von Tom Haigh (audible-edge), CC BY 3.0
(https://creativecommons.org/licenses/by/3.0/), https://opengameart.org/content/car-tire-squeal-skid-loop,
gekürzt und auf 24 kHz umgerechnet (`src/quietsch.js`).

OpenStreetMap: © OpenStreetMap-Mitwirkende, Open Database License (ODbL) 1.0,
https://www.openstreetmap.org/copyright

Verwendeter Auszug: `shuto-whole-network-20260804.json` aus
https://github.com/Awakehsh/kaido-routes (abgeleitet aus dem Geofabrik-Auszug
Kanto vom 4. August 2026). Neu erzeugen:

    python3 tools/strecken_bau.py shuto-whole-network-20260804.json src/tokio_strecken.js

Die Stadtstrecken stammen aus `data/build` von https://github.com/CaDs/tokyo.
Kurven sind gerundet und Fahrbahnen verbreitert. Die Geländehöhen gehen auf
国土地理院 (Geospatial Information Authority of Japan) zurück und sind bearbeitet.

    python3 tools/stadt_bau.py <data/build> src/stadt_strecken.js

## Tasten

Lenken Pfeile oder A/D, Gas Pfeil hoch oder W, Bremse Pfeil runter oder S,
Drift Leertaste, Nitro Umschalt, Schalten E/Q, Zurücksetzen R, Kamera C,
Pause Esc, Tastentafel H. Menüs: Pfeile, Enter, Esc.

## Xbox-Controller

Linker Stick lenken, RT Gas, LT Bremse, A Drift, X oder B Nitro, RB/LB schalten,
Y Kamera, Ansicht-Taste zurücksetzen, Menü-Taste Pause. Menüs: Stick oder Steuerkreuz, A, B, LB/RB für Reiter.
