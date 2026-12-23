  /* ------------------------------------------------------------------
     Scheinwerfer und Rückleuchten. Eigene Textur nur für die Lampen:
     Spalten Innenleben, Leuchten, Maske; Zeilen vorn, hinten. Eine Zelle zeigt
     eine Wagenseite in Metern. Der Shader versetzt das Innenleben gegen das Glas,
     dadurch bekommen die Lampen Tiefe.
     ------------------------------------------------------------------ */
  var LZ = { v: [.26, .76, .27], h: [0, .98, .26] };  // x-Beginn, Breite, halbe Höhe
  function lampenBild(cv, r, a, l, T, I, W) {
    let c = cv.getContext("2d"), S = cv.width / 3, z = a.hl || 0, N = a.tl || 0,
      zelle = (sp, ze, f) => {
        let [x0, b, h] = ze ? LZ.h : LZ.v, my = ze ? I : T;
        c.save(); c.beginPath(); c.setTransform(1, 0, 0, 1, 0, 0); c.rect(sp * S, ze * S, S, S); c.clip();
        c.setTransform(S / b, 0, 0, -S / (2 * h), sp * S - (x0 * S) / b, ze * S + S / 2 + (my * S) / (2 * h));
        f(c); c.restore();
      },
      pfad = (P) => { c.beginPath(); P.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); },
      scheibe = (x, y, R, f) => { c.beginPath(); c.arc(x, y, R, 0, 7); c.fillStyle = f; c.fill(); },
      ring = (x, y, R, b, f) => { c.beginPath(); c.arc(x, y, R, 0, 7); c.lineWidth = b; c.strokeStyle = f; c.stroke(); };
    c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#000"; c.fillRect(0, 0, cv.width, cv.height);
    /* ---- vorn */
    let zu = r.hl === "pop" && !z, form = null, li = [];
    if (!zu) {
      form = r.hp ? lampForm(r, T) : glatt([[.38, T - .045], [.38, T + .035], [.9, T + .055], [.9, T - .03]]);
      li = r.li ? r.li.map((q) => [q[0], T + q[1], q[2]]) : [[.5, T - .002, .036], [.64, T + .004, .036]];
      if (z === 6) { let o = Math.max(...form.map((q) => q[1])), u = Math.min(...form.map((q) => q[1])); form = form.map((q) => [q[0], Math.min(q[1], gt(u, o, .5) + (q[0] - .38) * .16)]); }
    }
    let dunkel = z === 2 || z === 6, licht = ["#fff1d0", "#ffffff", "#ffffff", "#f4faff", "#a9ccff", "#ffc04d", "#ff4a30"][z];
    zelle(0, 0, () => {
      c.fillStyle = dunkel ? "#0b0d0f" : "#7c868c"; c.fillRect(0, T - 1, 2, 2);
      if (!form) return;
      let G = c.createLinearGradient(0, T + .1, 0, T - .1);
      (dunkel ? [[0, "#1c2125"], [.5, "#0b0d0f"], [1, "#050607"]] : [[0, "#e3e9ec"], [.35, "#8d989e"], [.62, "#3d464b"], [1, "#a9b3b8"]]).forEach((q) => G.addColorStop(...q));
      c.fillStyle = G; c.fillRect(0, T - .4, 2, .8);
      for (let i = 0; i < 46; i++) { c.fillStyle = i & 1 ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.10)"; c.fillRect(.26 + i * .017, T - .4, .0085, .8); }
      let xa = Math.max(...form.map((q) => q[0]));                              // Blinker außen
      c.fillStyle = z === 1 || z === 4 ? "rgba(235,240,242,.7)" : "#b4601a"; c.fillRect(Math.min(.8, xa - .07), T - .4, .4, .8);
      c.fillStyle = "rgba(255,190,110,.35)"; for (let i = 0; i < 9; i++) c.fillRect(Math.min(.8, xa - .07), T - .16 + i * .036, .4, .007);
      for (let [x, y, R] of li) {
        scheibe(x, y, R * 1.24, "#050607"); ring(x, y, R * 1.17, R * .09, dunkel ? "#3a4249" : "#dfe6ea");
        let n = 20;
        for (let i = 0; i < n; i++) { let w = (i / n) * 6.2832, q = .5 + .5 * Math.sin(w * 2 + 1.1) * Math.cos(w * 3); c.beginPath(); c.moveTo(x, y); c.arc(x, y, R * 1.08, w, w + 6.2832 / n + .02); c.closePath(); let v = Math.round(70 + 165 * q); c.fillStyle = `rgb(${v},${v + 6},${Math.min(255, v + 12)})`; c.fill(); }
        let K = c.createRadialGradient(x, y, R * .1, x, y, R * 1.08); K.addColorStop(0, "rgba(255,255,255,.55)"); K.addColorStop(.45, "rgba(40,48,54,.35)"); K.addColorStop(1, "rgba(0,0,0,.5)"); scheibe(x, y, R * 1.08, K);
        if (z >= 3 || r.hp === "c") { scheibe(x, y, R * .66, "#101519"); let L = c.createRadialGradient(x - R * .2, y + R * .22, 0, x, y, R * .6); L.addColorStop(0, "#f4fbff"); L.addColorStop(.3, z === 4 ? "#6f9be0" : "#8fa6b4"); L.addColorStop(1, "#141b22"); scheibe(x, y, R * .58, L); ring(x, y, R * .62, R * .06, "#cfd8dd"); }
        else { scheibe(x, y, R * .3, "#c8d1d6"); scheibe(x, y, R * .2, "#ffffff"); }
      }
    });
    zelle(1, 0, () => {
      if (!form) return;
      for (let [x, y, R] of li) {
        let G = c.createRadialGradient(x, y, 0, x, y, R * 2.1); G.addColorStop(0, licht); G.addColorStop(.5, licht + "66"); G.addColorStop(1, licht + "00"); c.fillStyle = G; c.fillRect(x - R * 2.2, y - R * 2.2, R * 4.4, R * 4.4);
        let K = c.createRadialGradient(x, y, 0, x, y, R); K.addColorStop(0, "#ffffff"); K.addColorStop(.42, licht); K.addColorStop(1, licht + "30"); scheibe(x, y, R, K);
        if (z === 3 || z === 6) { ring(x, y, R * 1.12, R * .2, z === 6 ? "#ff3a22" : "#e6f4ff"); }
      }
      if (z === 1 || z === 4) { c.strokeStyle = licht; c.lineWidth = .008; c.beginPath(); form.slice(0, form.length).forEach((q, i) => { let y = q[1] - .018; i ? c.lineTo(q[0], y) : c.moveTo(q[0], y); }); c.globalAlpha = .6; c.stroke(); c.globalAlpha = 1; }
    });
    zelle(2, 0, () => { if (!form) return; for (let P of r.hp === "c" && z !== 6 ? [form.slice(0, 25), form.slice(25)] : [form]) { pfad(P); c.fillStyle = "#f00"; c.fill(); c.lineWidth = .014; c.lineJoin = "round"; c.strokeStyle = "#0f0"; c.globalCompositeOperation = "lighter"; c.stroke(); c.globalCompositeOperation = "source-over"; } });
    /* ---- hinten */
    let ct = null;
    zelle(0, 1, () => { c.fillStyle = N === 1 ? "#cfc4c4" : N ? "#0b0c0e" : "#5a080d"; c.fillRect(-1, I - 1, 3, 2); ct = W(c, 1, !1); });
    zelle(1, 1, () => W(c, 1, !0));
    zelle(2, 1, () => {
      c.fillStyle = "#f00"; c.strokeStyle = "#0f0"; c.lineWidth = .013;
      let U = r.tg && !N ? [glatt(r.tg.map((q) => [q[0], I + q[1]]))] : r.tk === "quad" && !N ? r.tq.map((q) => ellPfad(q[0], I, q[1] * 1.12, q[1] * 1.12)) : ct ? [ct] : [];
      for (let P of U) { pfad(P); c.globalCompositeOperation = "source-over"; c.fill(); c.globalCompositeOperation = "lighter"; c.stroke(); }
      c.globalCompositeOperation = "source-over";
    });
    /* Schnittkanten: wie weit die Lampe um die Ecke läuft */
    let hs = r.hs || .3;
    return [l - (r.ny || 0) * .75 - Math.max(.2, hs) * .95, T, -l + (r.ny || .08) * .35 + (r.tk === "quad" && !N && !r.tg ? .12 : .27), I];
  }
