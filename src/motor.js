  /* ------------------------------------------------------------------
     Motorklang. Die Schleifen in motorton.js stammen aus tools/motor_sim.c: Verbrennung, Ventile
     und Druckwellen in Krümmer, Turbine, Topf und Endrohr sind gerechnet, je Auto mit den Maßen
     seiner Bauart. Serie (0) und Rennanlage (1) liegen getrennt vor, dazu Schub und Ansaugung.
     Hier werden einzelne Arbeitstakte neu gemischt, damit nichts nach Schleife klingt.
     ------------------------------------------------------------------ */
  var MOTOR = {
    spurt: { red: 6700.0, idle: 860.0, tu: 0.5, bau: "1,8-Liter-Vierzylinder mit Turbo" },
    cibo: { red: 7400.0, idle: 780.0, cam: 5600.0, bau: "1,6-Liter-Vierzylinder, hochdrehend" },
    lionet: { red: 7000.0, idle: 850.0, bau: "2,0-Liter-Vierzylinder" },
    nion: { red: 6750.0, idle: 850.0, bau: "2,0-Liter-Vierzylinder, rau" },
    motte: { red: 7200.0, idle: 850.0, bau: "1,8-Liter-Vierzylinder, längs eingebaut" },
    selene: { red: 7900.0, idle: 780.0, cam: 6200.0, bau: "1,8-Liter-Vierzylinder mit Nockenumschaltung" },
    levant: { red: 6500.0, idle: 750.0, bau: "2,0-Liter-Vierzylinder" },
    zett: { red: 6600.0, idle: 820.0, tu: 0.5, bau: "1,8-Liter-Vierzylinder mit Turbo" },
    tyrann: { red: 6600.0, idle: 720.0, bau: "2,7-Liter-V6" },
    vektor: { red: 6300.0, idle: 700.0, bau: "2,5-Liter-Vierzylinder" },
    raska: { red: 8100.0, idle: 780.0, cam: 5900.0, bau: "2,0-Liter-Vierzylinder mit Nockenumschaltung" },
    kite: { red: 6600.0, idle: 750.0, bau: "2,4-Liter-Vierzylinder, tief" },
    tegra: { red: 8500.0, idle: 850.0, cam: 5750.0, bau: "1,8-Liter-Vierzylinder mit Nockenumschaltung" },
    boxer: { red: 6800.0, idle: 760.0, tu: 0.65, bau: "2,5-Liter-Boxer mit Turbo" },
    umbra: { red: 7100.0, idle: 780.0, tu: 0.7, bau: "2,0-Liter-Vierzylinder mit Turbo" },
    sol: { red: 9000.0, idle: 850.0, cam: 6000.0, bau: "2,0-Liter-Vierzylinder bis 9000 Umdrehungen" },
    kreisel: { red: 8200.0, idle: 820.0, tu: 0.8, bau: "Zweischeiben-Wankel mit zwei Turboladern" },
    zephyr: { red: 6800.0, idle: 680.0, bau: "3,5-Liter-V6" },
    aeon: { red: 7000.0, idle: 700.0, tu: 0.85, bau: "3,0-Liter-Reihensechser mit zwei Turboladern" },
    kuro: { red: 8200.0, idle: 950.0, tu: 0.8, bau: "2,6-Liter-Reihensechser mit zwei Turboladern" },
  };
  var puffer = new Map();
  function aufnahme(c,key) {
    if(puffer.has(key)) return puffer.get(key);
    const raw=atob(AUFNAHMEN[key]), b=c.createBuffer(1,raw.length,22050), y=b.getChannelData(0);
    for(let i=0;i<raw.length;i++){
      const n=(raw.charCodeAt(i)<<24)>>24;
      y[i]=Math.sign(n)*(256**(Math.abs(n)/127)-1)/255;
    }
    puffer.set(key,b);
    return b;
  }
  var ADS = [7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767],
    ADI = [-1, -1, -1, -1, 2, 4, 6, 8], MBYT = null;
  function adpcm([a, n, p, x]) {
    if (!MBYT) { let q = atob(MDAT); MBYT = new Uint8Array(q.length); for (let i = 0; i < q.length; i++) MBYT[i] = q.charCodeAt(i); }
    let y = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      let b = MBYT[a + (i >> 1)], k = i & 1 ? b >> 4 : b & 15, s = ADS[x], q = s >> 3;
      k & 1 && (q += s >> 2); k & 2 && (q += s >> 1); k & 4 && (q += s);
      p += k & 8 ? -q : q; p > 32767 ? (p = 32767) : p < -32768 && (p = -32768);
      x += ADI[k & 7]; x < 0 ? (x = 0) : x > 88 && (x = 88); y[i] = p / 32768;
    }
    return y;
  }
  /* Takte in neuer Reihenfolge aneinanderhängen, alle beginnen beim selben Kurbelwinkel */
  function taktMix(c, teile, cyc, sek, z) {
    let nz = Math.round(teile[0][0].length / cyc), K = Math.max(8, Math.round((sek * 22050) / cyc)), N = K * cyc, b = c.createBuffer(1, N, 22050), y = b.getChannelData(0),
      F = Math.min(220, Math.floor(cyc * .16)), v = -1, folge = [];
    for (let k = 0; k < K; k++) { let j; do j = Math.floor(z() * nz); while (nz > 2 && (j === v || (k === K - 1 && j === folge[0]))); folge.push(j); v = j; }
    for (let k = 0; k < K; k++) {
      let a = folge[k] * cyc, vor = ((folge[(k + K - 1) % K] + 1) % nz) * cyc, l = 1 + (z() - .5) * .1;
      for (let i = 0; i < cyc; i++) {
        let s = 0, w = i < F ? .5 - .5 * Math.cos((Math.PI * i) / F) : 1;
        for (let [x, g] of teile) s += g * (w === 1 ? x[a + i] : x[a + i] * w + x[vor + i] * (1 - w));
        y[k * cyc + i] = s * l;
      }
    }
    return b;
  }
  var ANTEIL = [[1, 0], [.62, .62], [.3, .9], [0, 1]], motorPuffer = new Map();
  function motorBau(c, id, st = 0) {
    let key = id + st;
    if (motorPuffer.has(key)) return motorPuffer.get(key);
    let E = MOTOR[id] || MOTOR.vektor, D = MTON[id] || MTON.vektor, z = Me(id.length * 97 + st * 7 + 3), [s0, s1] = ANTEIL[st],
      reihe = (p, sek) => D[p + 0].map((q, i) => { let r = D[p + 1][i], t = []; s0 && t.push([adpcm(q.slice(2)), s0]); s1 && t.push([adpcm(r.slice(2)), s1]); return { rpm: q[0], b: taktMix(c, t, q[1], sek, z) }; });
    let e = { E, st, an: reihe("on", 1.5), aus: reihe("of", 1.1), luft: D.L.map((q) => ({ rpm: q[0], b: taktMix(c, [[adpcm(q.slice(2)), 1]], q[1], 1.1, z) })) };
    /* der Leerlauf dient auch dem Schub als unterste Stufe */
    e.aus.unshift({ ...e.an[0] });
    motorPuffer.size > 5 && motorPuffer.delete(motorPuffer.keys().next().value);
    motorPuffer.set(key, e);
    return e;
  }
  var nachbarPuffer = new Map();
  function motorNachbar(c, id) {
    if (!nachbarPuffer.has(id)) { let D = MTON[id] || MTON.vektor, i = Math.floor(D.on1.length * .6), q = D.on1[i]; nachbarPuffer.set(id, { E: MOTOR[id] || MOTOR.vektor, rpm: q[0], b: taktMix(c, [[adpcm(D.on0[i].slice(2)), .4], [adpcm(q.slice(2)), .75]], q[1], 1.1, Me(9)) }); }
    return nachbarPuffer.get(id);
  }
  var knallPuffer = (c) => MTON.knall.map((q) => { let y = adpcm(q), b = c.createBuffer(1, y.length, 22050); b.getChannelData(0).set(y); return b; });
  var drehzahl = (E, r) => Math.max(E.idle * .85, E.idle + ((E.red - E.idle) * (r - .12)) / .88);
  /* Überblendung; die Schleifen laufen mit gleichem Kurbelwinkel, darum fast geradlinig */
  function stufenMix(S, n) {
    let g = S.map(() => 0), i = 0;
    while (i < S.length - 1 && S[i + 1].rpm < n) i++;
    if (n <= S[0].rpm || i === S.length - 1) { g[n <= S[0].rpm ? 0 : i] = 1; return g; }
    let t = Math.log(n / S[i].rpm) / Math.log(S[i + 1].rpm / S[i].rpm);
    g[i] = Math.pow(1 - t, .7); g[i + 1] = Math.pow(t, .7);
    return g;
  }
