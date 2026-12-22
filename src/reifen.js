  /* ------------------------------------------------------------------
     Reifen, Fahrbahn und Umgebung. Gummi quietscht, weil es ruckweise haftet und
     gleitet: ein Ton mit Obertönen, dessen Höhe schwankt, rau moduliert.
     ------------------------------------------------------------------ */
  function reifenSchleife(c, art) {
    let sr = 32000, N = sr * 3, b = c.createBuffer(1, N, sr), y = b.getChannelData(0), z = Me(art * 91 + 7),
      wander = (n, g) => { let p = Array.from({ length: n }, () => z() * 2 - 1); return (i) => { let q = (i / N) * n, a = Math.floor(q), t = q - a; t = t * t * (3 - 2 * t); return g * (p[a % n] * (1 - t) + p[(a + 1) % n] * t); }; },
      sum = 0, l1 = 0, l2 = 0;
    if (art < 2) {
      /* 0 helles Quietschen, 1 tieferes Heulen: je drei Reifen, leicht verstimmt */
      for (let k = 0; k < 3; k++) {
        let f = (art ? [505, 548, 611] : [865, 938, 1046])[k], w = wander(17 + k * 4, .055), w2 = wander(90 + k * 13, .018), v = wander(23 + k * 5, 1), r = wander(420, 1), ph = 0, zyk = 0;
        for (let i = 0; i < N; i++) zyk += (f * (1 + w(i) + w2(i))) / sr;
        let ko = Math.round(zyk) / zyk;                                   // ganze Schwingungen: nahtlos
        for (let i = 0; i < N; i++) {
          ph += (ko * f * (1 + w(i) + w2(i))) / sr; let p = ph * 6.2832, a = Math.max(0, .62 + .5 * v(i)) * (.74 + .26 * r(i));
          y[i] += a * (Math.sin(p) + .62 * Math.sin(2 * p + .4) + .44 * Math.sin(3 * p + 1.1) + .24 * Math.sin(4 * p) + .16 * Math.sin(5 * p + .7) + .09 * Math.sin(7 * p)) * [1, .8, .55][k];
        }
      }
      let n = 0; for (let i = 0; i < N; i++) { n += .4 * (z() * 2 - 1 - n); y[i] = Math.tanh(y[i] * .8) + n * .3; }
    } else {
      /* 2 Radieren auf Asphalt, 3 Abrollen */
      let R = new Float32Array(N), m = wander(art === 2 ? 260 : 60, 1), a = art === 2 ? .34 : .11, d = art === 2 ? .05 : .012;
      for (let i = 0; i < N; i++) R[i] = z() * 2 - 1;
      for (let g = 0; g < 2; g++) for (let i = 0; i < N; i++) { l1 += a * (R[i] - l1); l2 += d * (l1 - l2); if (g) y[i] = (l1 - l2) * (.7 + .45 * m(i)); }
    }
    for (let i = 0; i < N; i++) sum += y[i] * y[i];
    let k = .22 / Math.sqrt(sum / N); for (let i = 0; i < N; i++) y[i] *= k;
    return b;
  }
  /* Nachhall einer Tunnelröhre */
  function tunnelHall(c) {
    let n = Math.floor(c.sampleRate * 1.5), b = c.createBuffer(2, n, c.sampleRate);
    for (let k = 0; k < 2; k++) { let y = b.getChannelData(k), l = 0; for (let i = 0; i < n; i++) { let t = i / c.sampleRate; l += (.5 - .3 * Math.min(1, t)) * (Math.random() * 2 - 1 - l); y[i] = l * Math.exp(-t * 3.6) * (t < .012 ? t / .012 : 1); } for (let q of [.021, .037, .058, .083]) y[Math.floor((q + k * .004) * c.sampleRate)] += .7 * (1 - q * 6); }
    return b;
  }
  /* Schlupf eines Autos 0..1 je Ursache: Kurve, Bremse, Antrieb, Drift */
  function reifenLast(a, k) {
    if (a.air) return { kurve: 0, bremse: 0, antrieb: 0, drift: 0 };
    let v = Math.abs(a.sp), g = (a.P && a.P.grip) || 14, q = (a.me ? Math.abs(a.om) * v : Math.abs(k) * v * v) / g;
    return {
      kurve: v > 7 ? be(.66, 1.02, q) : 0,
      bremse: v > 5 ? (a.me && a.hand ? .85 : a.brk > .3 ? .3 + .35 * a.brk * be(6, 26, v) : 0) : 0,
      antrieb: lt((a.spin || 0) * 1.15, 0, 1),
      drift: a.drift ? lt(.35 + Math.abs(a.beta) * 1.5, 0, 1) * be(5, 11, v) : 0,
    };
  }
