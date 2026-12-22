  function reifenSchleife(c, art) {
    if (art >= 2) return aufnahme(c,"road");
    const q=atob(QUIETSCH), n=q.length, b=c.createBuffer(1,n,24000), y=b.getChannelData(0);
    let sum=0;
      for (let i = 0; i < n; i++) { let v = q.charCodeAt(i); v > 127 && (v -= 256); y[i] = (Math.sign(v) * (Math.pow(256, Math.abs(v) / 127) - 1)) / 255; sum += y[i] * y[i]; }
      let k = .22 / Math.sqrt(sum / n); for (let i = 0; i < n; i++) y[i] *= k;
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
