# Nachtschicht

Straßenrennen als einzelne HTML-Datei. `index.html` öffnen und spielen.

## Aufbau

- `src/spiel.js` Spiel samt three.js (aus dem bisherigen Bündel lesbar formatiert)
- `src/autos.js` Karosserien, Leuchten, Serienfelgen und Verkehrsfahrzeuge
- `src/motor.js` Motorklang: berechnet aus Zündfolge, Krümmer und Drehzahlband
- `src/tokio.js` Themen, Höhenprofil, Hängebrücke, Funkturm, Schilder
- `src/tokio_strecken.js` Strecken aus OpenStreetMap (erzeugt)
- `tools/` erzeugt die Strecken neu

Bauen: `python3 build.py` (braucht Python und Node, holt esbuild über npx).

## Streckendaten

Die Strecken `t1` bis `t8` und die Datei `src/tokio_strecken.js` stammen aus
OpenStreetMap: © OpenStreetMap-Mitwirkende, Open Database License (ODbL) 1.0,
https://www.openstreetmap.org/copyright

Verwendeter Auszug: `shuto-whole-network-20260804.json` aus
https://github.com/Awakehsh/kaido-routes (abgeleitet aus dem Geofabrik-Auszug
Kanto vom 4. August 2026). Neu erzeugen:

    python3 tools/strecken_bau.py shuto-whole-network-20260804.json src/tokio_strecken.js
