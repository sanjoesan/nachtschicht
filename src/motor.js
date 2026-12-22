  /* ------------------------------------------------------------------
     Motorklang. Jede Schleife wird aus einzelnen Auspuffstößen berechnet:
     Zündfolge -> Krümmer (Laufzeit je Zylinder) -> Rohrresonanz -> Topf.
     ang  Zündzeitpunkte in Grad über zwei Umdrehungen
     dl   zusätzliche Laufzeit je Zylinder in ms (ungleich lange Krümmer = Bollern)
     am   Stärke je Zylinder    l1/l2 Rohrlängen in m   cut Dämpfung des Topfs in Hz
     dr   Verzerrung   ns Strömungsrauschen   an Ansauggeräusch, af dessen Tonlage
     red/idle Drehzahlen   cam Drehzahl der Nockenumschaltung   tu Turbopfeifen
     sh   Schärfe des Stoßes   ji Unruhe von Takt zu Takt
     ------------------------------------------------------------------ */
  var I4 = [0, 180, 360, 540], V6 = [0, 120, 240, 360, 480, 600];
  var MOTOR = {
    spurt: { bau: "1,8-Liter-Vierzylinder mit Turbo", ang: I4, dl: [0, .25, .3, .05], am: [1, .92, .96, .9], l1: .5, l2: 3.6, cut: 1500, dr: 1.5, ns: .22, an: .25, af: 260, red: 6700, idle: 860, tu: .5, sh: .8, ji: .05 },
    cibo: { bau: "1,6-Liter-Vierzylinder, hochdrehend", ang: I4, dl: [0, .1, .1, 0], am: [1, .97, .98, .96], l1: .62, l2: 3.3, cut: 2400, dr: 1.7, ns: .24, an: .5, af: 380, red: 7400, idle: 780, cam: 5600, sh: 1.05, ji: .05 },
    lionet: { bau: "2,0-Liter-Vierzylinder", ang: I4, dl: [0, .2, .2, 0], am: [1, .94, .97, .93], l1: .7, l2: 3.1, cut: 1900, dr: 1.6, ns: .2, an: .48, af: 300, red: 7000, idle: 850, sh: .9, ji: .06 },
    nion: { bau: "2,0-Liter-Vierzylinder, rau", ang: I4, dl: [0, .55, .6, .1], am: [1, .8, .92, .76], l1: .45, l2: 3.5, cut: 1700, dr: 2.3, ns: .34, an: .22, af: 230, red: 6750, idle: 850, sh: .85, ji: .1 },
    motte: { bau: "1,8-Liter-Vierzylinder, längs eingebaut", ang: I4, dl: [0, .18, .2, .02], am: [1, .93, .97, .92], l1: .66, l2: 2.8, cut: 2300, dr: 1.6, ns: .2, an: .42, af: 340, red: 7200, idle: 850, sh: .95, ji: .05 },
    selene: { bau: "1,8-Liter-Vierzylinder mit Nockenumschaltung", ang: I4, dl: [0, .08, .1, 0], am: [1, .96, .98, .95], l1: .6, l2: 3.3, cut: 2500, dr: 1.8, ns: .24, an: .58, af: 410, red: 7900, idle: 780, cam: 6200, sh: 1.05, ji: .05 },
    levant: { bau: "2,0-Liter-Vierzylinder", ang: I4, dl: [0, .4, .42, .06], am: [1, .86, .94, .84], l1: .48, l2: 3.7, cut: 1500, dr: 1.9, ns: .26, an: .24, af: 220, red: 6500, idle: 750, sh: .8, ji: .07 },
    zett: { bau: "1,8-Liter-Vierzylinder mit Turbo", ang: I4, dl: [0, .22, .26, .05], am: [1, .93, .97, .92], l1: .5, l2: 3.8, cut: 1250, dr: 1.4, ns: .18, an: .22, af: 250, red: 6600, idle: 820, tu: .5, sh: .75, ji: .04 },
    tyrann: { bau: "2,7-Liter-V6", ang: V6, dl: [0, .5, 0, .5, .04, .55], am: [1, .84, .97, .82, .98, .85], l1: .55, l2: 3.6, cut: 1700, dr: 1.8, ns: .2, an: .34, af: 240, red: 6600, idle: 720, sh: .85, ji: .05 },
    vektor: { bau: "2,5-Liter-Vierzylinder", ang: I4, dl: [0, .35, .38, .05], am: [1, .88, .95, .85], l1: .52, l2: 3.6, cut: 1500, dr: 1.7, ns: .24, an: .3, af: 210, red: 6300, idle: 700, sh: .8, ji: .06 },
    raska: { bau: "2,0-Liter-Vierzylinder mit Nockenumschaltung", ang: I4, dl: [0, .06, .08, 0], am: [1, .97, .98, .96], l1: .72, l2: 3.2, cut: 2600, dr: 1.9, ns: .24, an: .62, af: 360, red: 8100, idle: 780, cam: 5900, sh: 1.1, ji: .05 },
    kite: { bau: "2,4-Liter-Vierzylinder, tief", ang: I4, dl: [0, .5, .5, .1], am: [1, .84, .93, .8], l1: .6, l2: 3.9, cut: 1450, dr: 2, ns: .28, an: .3, af: 190, red: 6600, idle: 750, sh: .8, ji: .08 },
    tegra: { bau: "1,8-Liter-Vierzylinder mit Nockenumschaltung", ang: I4, dl: [0, .05, .06, 0], am: [1, .98, .99, .97], l1: .74, l2: 3, cut: 3100, dr: 2.1, ns: .26, an: .75, af: 430, red: 8500, idle: 850, cam: 5750, sh: 1.2, ji: .05 },
    boxer: { bau: "2,5-Liter-Boxer mit Turbo", ang: I4, dl: [0, 2.7, .2, 3.1], am: [1, .7, .94, .62], l1: .5, l2: 3.7, cut: 1350, dr: 2, ns: .24, an: .2, af: 200, red: 6800, idle: 760, tu: .65, sh: .8, ji: .07 },
    umbra: { bau: "2,0-Liter-Vierzylinder mit Turbo", ang: I4, dl: [0, .3, .34, .08], am: [1, .9, .96, .87], l1: .42, l2: 3.7, cut: 1550, dr: 1.9, ns: .26, an: .24, af: 230, red: 7100, idle: 780, tu: .7, sh: .82, ji: .06 },
    sol: { bau: "2,0-Liter-Vierzylinder bis 9000 Umdrehungen", ang: I4, dl: [0, .05, .05, 0], am: [1, .98, .99, .97], l1: .7, l2: 2.7, cut: 3400, dr: 2, ns: .24, an: .7, af: 450, red: 9000, idle: 850, cam: 6000, sh: 1.25, ji: .04 },
    kreisel: { bau: "Zweischeiben-Wankel mit zwei Turboladern", ang: I4, dl: [0, .15, .02, .17], am: [1, .93, .98, .95], l1: .4, l2: 3.1, cut: 4200, dr: 3.6, ns: .5, an: .3, af: 330, red: 8200, idle: 820, tu: .8, sh: 2.1, ji: .12, rot: 1 },
    zephyr: { bau: "3,5-Liter-V6", ang: V6, dl: [0, .8, .03, .85, .05, .9], am: [1, .8, .97, .78, .98, .81], l1: .62, l2: 3.3, cut: 2100, dr: 2.4, ns: .24, an: .42, af: 260, red: 6800, idle: 680, sh: .95, ji: .05 },
    aeon: { bau: "3,0-Liter-Reihensechser mit zwei Turboladern", ang: V6, dl: [0, .1, .05, .1, .05, .12], am: [1, .96, .99, .95, .98, .96], l1: .46, l2: 3.8, cut: 1900, dr: 1.8, ns: .2, an: .28, af: 270, red: 7000, idle: 700, tu: .85, sh: .9, ji: .03 },
    kuro: { bau: "2,6-Liter-Reihensechser mit zwei Turboladern", ang: V6, dl: [0, .06, .03, .06, .03, .07], am: [1, .97, .99, .96, .99, .97], l1: .4, l2: 3.5, cut: 2700, dr: 2.2, ns: .26, an: .5, af: 370, red: 8200, idle: 950, tu: .8, sh: 1.1, ji: .035 },
  };
  /* Ausbaustufe 0..3: Endrohr und Filter, Nocken und Fächerkrümmer, Titananlage.
     off Öffnung des Topfs, biss Verzerrung, echo Rohrresonanz, hub Leerlaufschütteln, ansaug offener Filter */
  var STUFE = [
    { off: 1.25, biss: 1.15, sh: 1.05, ns: 1, echo: .46, hub: 1, ansaug: 1 },
    { off: 1.8, biss: 1.4, sh: 1.15, ns: 1.2, echo: .54, hub: 1.15, ansaug: 2.1 },
    { off: 2.5, biss: 1.75, sh: 1.3, ns: 1.45, echo: .6, hub: 2, ansaug: 2.6 },
    { off: 3.6, biss: 2.2, sh: 1.5, ns: 1.7, echo: .66, hub: 2.8, ansaug: 3.1 },
  ];
  /* Rechnet nahtlose Schleifen: y Auspuff, a Ansaugung. last: 1 = Vollgas, 0 = Schub */
  function motorSchleife(E, rpm, last, sr, st = 0, sek = 1.3) {
    let U = STUFE[st], per = 120 / rpm,
      zyk = Math.max(8, Math.round(sek / per)),
      N = Math.round(zyk * per * sr),
      cyc = N / zyk,
      x = new Float32Array(N), in1 = new Float32Array(N), en = new Float32Array(N),
      z = Me(Math.round(rpm) * 7 + last * 3 + E.red),
      hoch = E.cam && rpm > E.cam ? 1 : 0,
      q = rpm / E.red,
      grad = 1 / (6 * rpm),
      sh = E.sh * U.sh,
      ta = (.0001 + 2.2 * grad) / sh,
      td = (.0004 + 15 * grad) / Math.sqrt(sh) * (E.rot ? 1.35 : 1),
      leer = Math.exp(-(rpm - E.idle) / 700),
      ruhe = Math.min(.34, E.ji * (1.2 + 2.6 * leer * U.hub * (E.rot ? 1.8 : 1)));
    for (let k = 0; k < zyk; k++) {
      let hub = 1 - (st > 1 ? .3 * leer * (k % 3 === 0 ? 1 : 0) : 0);     // scharfe Nocken: der Leerlauf galoppiert
      for (let c = 0; c < E.ang.length; c++) {
        let A = hub * E.am[c] * (1 + (z() - .5) * 2 * ruhe) * (last ? 1 : .34),
          t0 = k * cyc + (E.ang[c] / 720) * cyc + (E.dl[c] / 1000) * sr + (z() - .5) * ruhe * .02 * cyc,
          n = Math.min(N - 1, Math.ceil((td * 7 + ta) * sr)), i0 = Math.ceil(t0);
        if (E.rot && !last && z() < .3) A *= .25;                       // Schubaussetzer des Wankels
        if (!last && st > 0 && q > .3 && z() < .05 * st) A *= 2.6;       // unverbrannter Rest zündet im Rohr
        for (let i = 0; i < n; i++) {
          let t = (i0 + i - t0) / sr, p = (1 - Math.exp(-t / ta)) * Math.exp(-t / td), j = (((i0 + i) % N) + N) % N;
          /* Hauptstoß und kurzer Unterdruck danach */
          p -= .32 * Math.exp(-(((t - td * 3.2) / (td * 1.1)) ** 2));
          x[j] += A * p; en[j] += A * Math.max(0, p);
        }
        let t1 = t0 + cyc * .52, m = Math.min(N - 1, Math.ceil(.24 * cyc));   // Ansaugtakt
        for (let i = 0; i < m; i++) in1[(((Math.ceil(t1) + i) % N) + N) % N] += Math.sin((Math.PI * i) / m) ** 2 * (.6 + .4 * E.am[c]);
      }
    }
    let y = new Float32Array(N), a = new Float32Array(N), D1 = Math.max(2, Math.round(((2 * E.l1) / 560) * sr)), D2 = Math.max(4, Math.round(((2 * E.l2) / 470) * sr)),
      b1 = new Float32Array(D1), b2 = new Float32Array(D2), i1 = 0, i2 = 0, f1 = 0, f2 = 0, lp1 = 0, lp2 = 0, hp = 0, hx = 0, nl = 0, tf = 0,
      cut = Math.min(9000, 1.7 * E.cut * U.off * (last ? .8 + 1.1 * q : .5 + .4 * q) * (hoch ? 1.45 : 1)), a1 = 1 - Math.exp((-6.283 * cut) / sr), a2 = 1 - Math.exp((-6.283 * Math.min(15000, cut * 3)) / sr),
      res = (f, r) => ({ c: 2 * r * Math.cos((6.283 * f) / sr), r: r * r, k: 1 - r, a: 0, b: 0 }),
      R1 = res(E.af * (.8 + .5 * q), .985), R2 = res(E.af * 2.6 * (.9 + .25 * q), .975), R3 = res(1650 + E.af, .94),
      go = (R, v) => { let u = v + R.c * R.a - R.r * R.b; R.b = R.a; R.a = u; return u * R.k; },
      rausch = new Float32Array(N), atl = 1 - Math.exp((-6.283 * 170) / sr);
    for (let i = 0; i < N; i++) rausch[i] = z() * 2 - 1;
    let dr = E.dr * U.biss * (last ? .7 + .6 * q : .5) * (hoch ? 1.3 : 1);
    for (let g = 0; g < 3; g++)
      for (let i = 0; i < N; i++) {
        nl += .6 * (rausch[i] - nl);
        let s = x[i] + nl * en[i] * E.ns * U.ns * (.8 + q);
        f1 += .75 * (b1[i1] - f1); s -= .6 * f1; b1[i1] = s; i1 = (i1 + 1) % D1;       // Krümmer
        f2 += (.24 + .08 * st) * (b2[i2] - f2); let o = s - U.echo * f2; b2[i2] = o; i2 = (i2 + 1) % D2; // Abgasrohr
        hp = .988 * (hp + o - hx); hx = o;                                             // Abstrahlung am Endrohr
        let v = Math.tanh(hp * dr * 1.5) + .16 * Math.abs(Math.tanh(hp * dr * 1.5));
        lp1 += a1 * (v - lp1); lp2 += a2 * (lp1 - lp2); tf += atl * (v - tf);
        let e = in1[i] * (.5 + .5 * rausch[i]), u = go(R1, e) + .7 * go(R2, e) + .35 * go(R3, e * rausch[(i * 7) % N]);
        if (g === 2) { y[i] = lp2 + .55 * tf + (v - lp1) * (.1 + .05 * st) * (last ? 1 : .4); a[i] = u; }
      }
    let norm = (w, k0) => {
      let m = 0, sum = 0; for (let i = 0; i < N; i++) m += w[i]; m /= N;
      for (let i = 0; i < N; i++) { w[i] -= m; sum += w[i] * w[i]; }
      let k = .2 / Math.sqrt(sum / N + 1e-9); for (let i = 0; i < N; i++) w[i] = Math.tanh(w[i] * k * k0);
    };
    norm(y, 1.1); norm(a, 1.1);
    return { y, a, rpm: (zyk * 120 * sr) / N };
  }
  var motorStufen = (E) => {
    let s = [E.idle, E.idle * 1.75, E.red * .33, E.red * .47, E.red * .62, E.red * .79, E.red];
    if (E.cam) { s = s.filter((v) => Math.abs(v - E.cam) > 500); s.push(E.cam - 60, E.cam + 60); }
    return s.sort((a, b) => a - b);
  };
  var motorPuffer = {};
  var motorTon = (c, y) => { let b = c.createBuffer(1, y.length, 32000); b.getChannelData(0).set(y); return b; };
  function motorBau(c, id, st = 0) {
    let key = id + st;
    if (motorPuffer[key]) return motorPuffer[key];
    let E = MOTOR[id] || MOTOR.vektor, an = [], luft = [];
    motorStufen(E).forEach((v, i, A) => { let o = motorSchleife(E, v, 1, 32000, st); an.push({ b: motorTon(c, o.y), rpm: o.rpm }); (i % 2 === 0 || i === A.length - 1 || (E.cam && v > E.cam)) && luft.push({ b: motorTon(c, o.a), rpm: o.rpm }); });
    let aus = [E.idle, E.red * .35, E.red * .62, E.red].map((v) => { let o = motorSchleife(E, v, 0, 32000, st); return { b: motorTon(c, o.y), rpm: o.rpm }; });
    return (motorPuffer[key] = { E, st, an, aus, luft });
  }
  /* Gegner: eine Schleife genügt */
  function motorNachbar(c, id, st = 1) {
    let key = "n" + id + st;
    if (motorPuffer[key]) return motorPuffer[key];
    let E = MOTOR[id] || MOTOR.vektor, o = motorSchleife(E, E.red * .62, 1, 32000, st, 1);
    return (motorPuffer[key] = { E, b: motorTon(c, o.y), rpm: o.rpm });
  }
  /* Knall im heißen Auspuff: Druckstoß, Nachhall im Rohr */
  function knallPuffer(c) {
    return Array.from({ length: 6 }, (_, k) => {
      let sr = 32000, N = Math.floor(sr * .22), y = new Float32Array(N), z = Me(k * 31 + 5), D = Math.floor(sr * (.0105 + k * .0016)), l = 0, f = 78 + k * 13, mx = 0;
      for (let i = 0; i < N; i++) {
        let t = i / sr; l += .55 * ((z() * 2 - 1) - l);
        y[i] = Math.tanh(2.6 * (l * 1.6 * Math.exp(-t / .0075) + .95 * Math.sin(6.283 * f * t * (1 + .6 * Math.exp(-t / .02))) * Math.exp(-t / .032)) * Math.min(1, t / .0006)) - (i > D ? .5 * y[i - D] : 0);
        mx = Math.max(mx, Math.abs(y[i]));
      }
      for (let i = 0; i < N; i++) y[i] *= (.9 / mx) * Math.min(1, (N - i) / 900);
      return motorTon(c, y);
    });
  }
  var drehzahl = (E, r) => Math.max(E.idle * .85, E.idle + ((E.red - E.idle) * (r - .12)) / .88);
  /* Lautstärke der Stufen: Überblendung mit gleicher Leistung */
  function stufenMix(S, n) {
    let g = S.map(() => 0), i = 0;
    while (i < S.length - 1 && S[i + 1].rpm < n) i++;
    if (n <= S[0].rpm || i === S.length - 1) { g[n <= S[0].rpm ? 0 : i] = 1; return g; }
    let t = Math.log(n / S[i].rpm) / Math.log(S[i + 1].rpm / S[i].rpm);
    g[i] = Math.cos(t * 1.5708); g[i + 1] = Math.sin(t * 1.5708);
    return g;
  }
