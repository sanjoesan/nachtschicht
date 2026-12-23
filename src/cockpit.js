  /* Fahrerseite: die lokale +x-Achse des Autos zeigt bei Blick in Fahrtrichtung nach links. */
  function cockpitSeite(id){return id==="spurt"||id==="kuro"||id==="kreisel"||id==="tegra" ? -1 : 1}
  /* In der Innensicht zeigen die echten Instrumente alles an, der aufgemalte Tacho verschwindet. */
  function cockpitHUD(ui,app){
    cockpit3D(app);
    ui.tx.canvas.hidden=!!(app.ck&&app.ck.g.visible);
  }
