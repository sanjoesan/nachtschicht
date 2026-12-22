  /* ------------------------------------------------------------------
     Reifen, Fahrbahn und Umgebung. Das Quietschen ist eine echte Aufnahme (quietsch.js),
     Radieren, Abrollen und Tunnelhall sind berechnet.
     ------------------------------------------------------------------ */
  function reifenSchleife(c, art) {
    let sr = 32000, N = sr * 3, b = c.createBuffer(1, N, sr), y = b.getChannelData(0), z = Me(art * 91 + 7),
      wander = (n, g) => { let p = Array.from({ length: n }, () => z() * 2 - 1); return (i) => { let q = (i / N) * n, a = Math.floor(q), t = q - a; t = t * t * (3 - 2 * t); return g * (p[a % n] * (1 - t) + p[(a + 1) % n] * t); }; },
      sum = 0, l1 = 0, l2 = 0;
    if (art < 2) {
      /* Aufnahme entpacken und nahtlos auf Länge bringen */
      let q = atob(QUIETSCH), n = q.length; N = 0; sum = 0;
      b = c.createBuffer(1, n, 24000); y = b.getChannelData(0);
      for (let i = 0; i < n; i++) { let v = q.charCodeAt(i); v > 127 && (v -= 256); y[i] = (Math.sign(v) * (Math.pow(256, Math.abs(v) / 127) - 1)) / 255; sum += y[i] * y[i]; }
      let k = .22 / Math.sqrt(sum / n); for (let i = 0; i < n; i++) y[i] *= k;
      return b;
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
