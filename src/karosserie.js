  /* ------------------------------------------------------------------
     Karosseriebau. Jedes Auto besteht aus zwei Schalen, wie beim echten Vorbild:
       Rumpf   waagerechte Ringe vom Schweller bis zur Schulter, darüber Haube und Heckdeckel
       Kabine  Ringe von der Gürtellinie bis zum Dachholm, darüber das Dach
     Scheiben, Radhäuser, Grill und Lufteinlässe werden danach wirklich ausgeschnitten.
     Maße je Auto in BAU (autos_bau.js). x ab Mitte, y ab Boden, z nach vorn.
     ------------------------------------------------------------------ */
  /* glatte Kurve ohne Überschwinger durch Stützpunkte [t, wert] */
  var kurve = (P) => {
    P = P.slice().sort((a, b) => a[0] - b[0]).filter((q, i, A) => !i || q[0] - A[i - 1][0] > 1e-4);
    let n = P.length, d = [], m = [];
    for (let i = 0; i < n - 1; i++) d[i] = (P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]);
    for (let i = 0; i < n; i++) m[i] = i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]);
    return (t) => {
      if (t <= P[0][0]) return P[0][1];
      if (t >= P[n - 1][0]) return P[n - 1][1];
      let i = 0; while (t > P[i + 1][0]) i++;
      let h = P[i + 1][0] - P[i][0], s = (t - P[i][0]) / h, a = s * s, b = a * s;
      return (2 * b - 3 * a + 1) * P[i][1] + (b - 2 * a + s) * h * m[i] + (3 * a - 2 * b) * P[i + 1][1] + (b - a) * h * m[i + 1];
    };
  };
  var glocke = (x, b) => Math.exp(-((x / b) ** 2));
  /* Punkt auf der Superellipse, Winkel 0 = Mitte, 1 = Seite */
  var superE = (f, p) => { let a = f * 1.570796, s = Math.sin(a), c = Math.max(0, Math.cos(a)), r = (s ** p + c ** p) ** (-1 / p); return [r * s, r * c]; };

  function Kg(s, t) {
    let e = t.parts || {}, B = s.bau, i = e.wide || 0, n = s.L / 2, r = n - s.fo, a = r - s.wb, W2 = s.W / 2,
      l = [0.012, 0.055, 0.095][i], o = (t.low || 0) * 0.011, fb = s.fb || [0, 0], yb = 0.178 - 0.012 * (e.skirt ? 1 : 0),
      sanft = (f) => (y) => (f(y - 0.022) + 2 * f(y) + f(y + 0.022)) / 4, fp = sanft(kurve(B.fp)), rp = sanft(kurve(B.rp)), dF = fp(B.hn), dR = rp(s.dk),
      za = B.zw - 0.42, zq = a + 0.02,
      C = kurve([[-n, s.dk - 0.01], [-n + dR, s.dk], [Math.min(B.zd - 0.02, -n + dR + 0.12), B.dm ?? s.dk + 0.004], [B.zd + 0.2, B.b[3] + 0.03], [za, s.hc], [B.zw, s.hc], [gt(B.zw, n - dF, 0.5), gt(s.hc, B.hn, 0.5) + (B.bow ?? 0.02)], [n - dF - 0.1, B.hn + (B.nk ?? 0.018)], [n - dF, B.hn], [n, B.hn - 0.01]]),
      S = kurve([[-n, B.b[5]], [-n + 0.3, B.b[5] + (B.b[4] - B.b[5]) * 0.5], [zq, B.b[4]], [zq + 0.55, B.b[3]], [za, B.b[2]], [r, B.b[1]], [n - 0.42, gt(B.b[1], B.b[0], 0.55)], [n - 0.12, B.b[0]]]),
      quer = kurve([[0, -0.05], [0.1, -0.034], [0.28, -0.012], [0.55, 0], [0.76, -0.005], [0.9, -0.02], [1, -0.042]].map((q) => [q[0], q[1] * (B.quer ?? 1)])),
      hip = s.hip ?? 0.01, breit = W2 - Math.max(...fb) * 0.55,
      hwS = (z, y) => {
        let h = lt((y - yb) / (S(z) - yb), 0, 1), x = breit + quer(h) - hip * glocke(z - (r + a) / 2 - 0.1, 0.72);
        let v = be(0.12, 0.42, h) * (1 - 0.45 * be(0.8, 1, h));
        x += (fb[0] * glocke(z - r, 0.44) + fb[1] * glocke(z - a, 0.5)) * v;
        if (B.kante) for (let [k, tief, br] of B.kante) h < k && (x -= tief * Math.exp(-(k - h) / (br || 0.1)) * be(0, 0.02, k - h));
        let R = s.wr + 0.035, d = Math.min(Math.hypot(z - r, y - s.wr), Math.hypot(z - a, y - s.wr));
        x += l * (1 - be(R + 0.01, R + (i ? 0.2 : 0.09), d));
        x -= (B.ein ?? 0.012) * (be(r - 0.1, n - 0.4, z) + be(-a - 0.1, n - 0.4, -z));
        return x;
      },
      top0 = (x, z) => {
        let q = Math.min(1, Math.abs(x) / W2), y = C(z) + (S(z) - C(z)) * q ** (B.qk ?? 2.3), ha = be(B.zw - 0.05, B.zw + 0.25, z) * (1 - be(n - 0.42, n - 0.12, z));
        y += (B.kot ?? 0) * glocke(z - r + 0.05, 0.42) * glocke(q - 0.8, 0.15);
        if (B.rip) for (let [x0, x1, h, br] of B.rip) y += h * ha * glocke(Math.abs(x) - gt(x0, x1, be(B.zw, n - 0.2, z)), br);
        if (B.kotH) y += B.kotH * glocke(z - a, 0.45) * glocke(q - 0.84, 0.16);
        return y;
      },
      lf = B.lf ?? 0.6, pf = B.pf ?? 2.6, lr = B.lr ?? 0.45, pr = B.pr ?? 3,
      ring = (y, u) => {
        let c0 = n - fp(y) - lf, c1 = -n + rp(y) + lr;
        if (u <= 1) { let [q, c] = superE(u, pf), nx = q ** (pf - 1) / W2, nz = c ** (pf - 1) / lf, m = Math.hypot(nx, nz); return [hwS(c0, y) * q, c0 + lf * c, nx / m, nz / m]; }
        if (u >= 2) { let [q, c] = superE(3 - u, pr), nx = q ** (pr - 1) / W2, nz = -(c ** (pr - 1)) / lr, m = Math.hypot(nx, nz); return [hwS(c1, y) * q, c1 - lr * c, nx / m, nz / m]; }
        let z = gt(c0, c1, u - 1); return [hwS(z, y), z, 1, 0];
      },
      /* Kabine */
      ins = (z) => gt(B.ins?.[1] ?? 0.03, B.ins?.[0] ?? 0.055, be(B.zd + 0.35, B.zw - 0.5, z)),
      T = kurve([[B.zr, B.hr ?? s.H - 0.045], [gt(B.zf, B.zr, B.gip ?? 0.45), s.H], [B.zf, B.hf ?? s.H - 0.03]]),
      dach = (x, z) => T(z) - (B.dk ?? 0.05) * Math.min(1.2, Math.abs(x) / s.rw) ** 2.4,
      rwz = (z) => s.rw * (1 - (B.rt ?? 0.06) * lt((B.zf - z) / (B.zf - B.zr), 0, 1) ** 2 - 0.03 * be(B.zf - 0.3, B.zf, z)),
      lw = B.lw ?? 0.46, ld = B.ld ?? 0.3, lwr = B.lwr ?? 0.2, ldr = B.ldr ?? 0.2, pw = B.pw ?? 2.7, pd = B.pd ?? 3.2,
      kante = (zv, zh, lv, lh, u, X) => {
        if (u <= 1) { let [q, c] = superE(u, pw), z = zv - lv + lv * c; return [X(zv - lv) * q, z, q ** 1.7, c ** 1.7]; }
        if (u >= 2) { let [q, c] = superE(3 - u, pd), z = zh + lh - lh * c; return [X(zh + lh) * q, z, q ** 2.2, -(c ** 2.2)]; }
        let z = gt(zv - lv, zh + lh, u - 1); return [X(z), z, 1, 0];
      },
      kab = (u, v) => {
        let A = kante(B.zw, B.zd, lw, ld, u, (z) => hwS(z, S(z)) - ins(z)), E = kante(B.zf, B.zr, lwr, ldr, u, rwz),
          ya = top0(A[0], A[1]) - 0.03, ye = dach(E[0], E[1]), w = Math.sin(Math.PI * v ** (B.vb ?? 1)), nx = gt(A[2], E[2], v), nz = gt(A[3], E[3], v), b = nz > 0 ? (B.wb ?? 0.035) : (B.hb ?? 0.03);
        return [gt(A[0], E[0], v) + nx * w * (B.sb ?? 0.022), gt(ya, ye, v) + Math.abs(nz) * w * b, gt(A[1], E[1], v) + nz * w * b * 0.5];
      },
      suche = (f, z) => { let lo = 0, hi = 1; for (let k = 0; k < 24; k++) { let m = (lo + hi) / 2; f(m) > z ? (lo = m) : (hi = m); } return (lo + hi) / 2; },
      mitte = (z) => {
        if (z >= B.zw || z <= B.zd) return 0;
        if (z <= B.zf && z >= B.zr) return T(z);
        if (z > B.zf) return kab(0, 1 - suche((v) => kab(0, 1 - v)[2] * -1, -z))[1];
        return kab(3, suche((v) => -kab(3, v)[2], -z))[1];
      };
    return {
      b: s, p: e, Lh: n, zF: r, zR: a, wide: i, flare: l, low: o, fb, Ra: s.wr + 0.035, yb: () => yb,
      ring, top0, S, C, hwS, kab, dach, rwz, T, suche, fp, rp,
      belt: (z) => S(z),
      top: (z) => Math.max(C(z), mitte(z)),
      hw(z, y = 0.6) {
        let c0 = n - fp(y) - lf, c1 = -n + rp(y) + lr;
        if (z > c0) return hwS(c0, y) * (1 - Math.min(1, (z - c0) / lf) ** pf) ** (1 / pf);
        if (z < c1) return hwS(c1, y) * (1 - Math.min(1, (c1 - z) / lr) ** pr) ** (1 / pr);
        return hwS(z, y);
      },
    };
  }

  /* ---- Schneiden ---------------------------------------------------- */
  var ACHSE = { x: [2, 1, 0], z: [0, 1, 2], y: [0, 2, 1], v: [0, 7, 2] };  // Bildachsen a, b und Tiefe
  var flaeche2 = (P) => P.reduce((s, q, i) => { let r = P[(i + 1) % P.length]; return s + q[0] * r[1] - r[0] * q[1]; }, 0) / 2;
  /* Vieleck in konvexe Teile zerlegen */
  function konvex(P) {
    P = P.filter((q, i) => { let r = P[(i + P.length - 1) % P.length]; return Math.hypot(q[0] - r[0], q[1] - r[1]) > 1e-4; });
    if (flaeche2(P) < 0) P = P.slice().reverse();
    let kr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]), ok = (Q) => Q.every((q, i) => kr(q, Q[(i + 1) % Q.length], Q[(i + 2) % Q.length]) > -1e-7);
    /* fast konvexe Umrisse als Hülle nehmen und überflüssige Punkte weglassen, das spart viele Dreiecke */
    let So = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), halb = (L) => { let H = []; for (let q of L) { while (H.length > 1 && kr(H[H.length - 2], H[H.length - 1], q) <= 1e-9) H.pop(); H.push(q); } H.pop(); return H; }, Hu = [...halb(So), ...halb(So.slice().reverse())];
    if (flaeche2(Hu) < flaeche2(P) * 1.014) {
      for (let i = 0; Hu.length > 5 && i < Hu.length; ) { let a = Hu[(i + Hu.length - 1) % Hu.length], b = Hu[i], c = Hu[(i + 1) % Hu.length]; kr(a, b, c) / (Math.hypot(c[0] - a[0], c[1] - a[1]) || 1) < 0.0009 ? Hu.splice(i, 1) : i++; }
      return [Hu];
    }
    let V = P.slice(), T = [];
    for (let g = 0; V.length > 3 && g < 500; g++) {
      let da = !1;
      for (let i = 0; i < V.length; i++) {
        let a = V[(i + V.length - 1) % V.length], b = V[i], c = V[(i + 1) % V.length];
        if (kr(a, b, c) <= 1e-9) continue;
        if (V.some((q) => q !== a && q !== b && q !== c && kr(a, b, q) >= 0 && kr(b, c, q) >= 0 && kr(c, a, q) >= 0)) continue;
        T.push([a, b, c]); V.splice(i, 1); da = !0; break;
      }
      if (!da) break;
    }
    V.length >= 3 && T.push(V);
    for (let da = !0; da; ) {                                        // benachbarte Teile wieder verbinden
      da = !1;
      out: for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) {
        let A = T[i], C = T[j];
        for (let p = 0; p < A.length; p++) for (let q = 0; q < C.length; q++)
          if (A[p] === C[(q + 1) % C.length] && A[(p + 1) % A.length] === C[q]) {
            let M = [];
            for (let k = 1; k <= A.length; k++) M.push(A[(p + k) % A.length]);
            for (let k = 2; k < C.length; k++) M.push(C[(q + k) % C.length]);
            if (ok(M)) { T[i] = M; T.splice(j, 1); da = !0; break out; }
          }
      }
    }
    return T;
  }
  var weite = (P, d) => {                                            // Umriss nach außen versetzen
    let n = P.length, s = flaeche2(P) < 0 ? 1 : -1;
    return P.map((b, i) => {
      let a = P[(i + n - 1) % n], c = P[(i + 1) % n], u = [b[0] - a[0], b[1] - a[1]], v = [c[0] - b[0], c[1] - b[1]], lu = Math.hypot(...u) || 1, lv = Math.hypot(...v) || 1,
        x = -u[1] / lu - v[1] / lv, y = u[0] / lu + v[0] / lv, m = Math.hypot(x, y) || 1, k = Math.min(1.6, 2 / m);
      return [b[0] + (x / m) * d * k * s, b[1] + (y / m) * d * k * s];
    });
  };
  /* Netz als Liste von Dreiecken aus Punkten [x y z nx ny nz material kennung schatten] */
  var netzAus = (u) => { let R = []; for (let i = 0; i < u.w.length; i += 3) R.push([0, 1, 2].map((k) => { let j = (i + k) * 3; return [u.p[j], u.p[j + 1], u.p[j + 2], u.n[j], u.n[j + 1], u.n[j + 2], u.a[j], u.a[j + 1], u.a[j + 2]]; })); return R; };
  var netzIn = (u, D) => { for (let t of D) for (let v of t) (u.p.push(v[0], v[1], v[2]), u.n.push(v[3], v[4], v[5]), u.a.push(v[6], v[7], v[8]), u.w.push(0)); };
  var misch = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
  /* schneidet das Vieleck aus dem Netz. Ergebnis: [Rest, Ausschnitt] */
  function schnitt(D, ax, seite, P, mehr) {
    let [ia, ib, id] = ACHSE[ax], K = konvex(P), x0 = Math.min(...P.map((q) => q[0])), x1 = Math.max(...P.map((q) => q[0])), y0 = Math.min(...P.map((q) => q[1])), y1 = Math.max(...P.map((q) => q[1])), rest = [], innen = [];
    for (let t of D) {
      let A = t.map((v) => v[ia]), C = t.map((v) => v[ib]);
      if (Math.min(...A) > x1 || Math.max(...A) < x0 || Math.min(...C) > y1 || Math.max(...C) < y0 || t[0][3 + id] * seite + t[1][3 + id] * seite + t[2][3 + id] * seite < 0.12 || (mehr && !mehr(t))) { rest.push(t); continue; }
      let F = [t];
      for (let Q of K) {
        let N = [];
        for (let f of F) {
          let drin = f, neu = [];
          for (let i = 0; i < Q.length && drin; i++) {
            let a = Q[i], b = Q[(i + 1) % Q.length], ex = b[0] - a[0], ey = b[1] - a[1], le = Math.hypot(ex, ey) || 1, d = drin.map((v) => (ex * (v[ib] - a[1]) - ey * (v[ia] - a[0])) / le);
            if (d.every((x) => x >= -1e-6)) continue;
            if (d.every((x) => x <= 1e-6)) { drin = null; break; }
            let I = [], O = [];
            drin.forEach((v, j) => {
              let m = (j + 1) % drin.length, p = d[j], q = d[m];
              p >= 0 && I.push(v); p <= 0 && O.push(v);
              if (p * q < 0) { let w = misch(v, drin[m], p / (p - q)); I.push(w); O.push(w); }
            });
            O.length > 2 && neu.push(O); drin = I.length > 2 ? I : null;
          }
          if (drin) { innen.push(drin); N.push(...neu); } else N.push(f);
        }
        F = N;
      }
      rest.push(...F.flatMap(faecher));
    }
    return [rest, innen.flatMap(faecher)];
  }
  var faecher = (f) => { let R = []; for (let i = 1; i < f.length - 1; i++) R.push([f[0].slice(), f[i].slice(), f[i + 1].slice()]); return R; };
  /* Oberfläche an einer Bildstelle suchen: [x, y, z, n] */
  function lot(D, ax, seite, a, b) {
    let [ia, ib, id] = ACHSE[ax], best = null, nah = null, dn = 1e9;
    for (let t of D) {
      if (t[0][3 + id] * seite < -0.2) continue;
      let [p, q, r] = t, de = (q[ib] - r[ib]) * (p[ia] - r[ia]) + (r[ia] - q[ia]) * (p[ib] - r[ib]);
      for (let v of t) { let h = (v[ia] - a) ** 2 + (v[ib] - b) ** 2; h < dn && ((dn = h), (nah = v)); }
      if (Math.abs(de) < 1e-10) continue;
      let u = ((q[ib] - r[ib]) * (a - r[ia]) + (r[ia] - q[ia]) * (b - r[ib])) / de, v = ((r[ib] - p[ib]) * (a - r[ia]) + (p[ia] - r[ia]) * (b - r[ib])) / de, w = 1 - u - v;
      if (u < -1e-4 || v < -1e-4 || w < -1e-4) continue;
      let R = p.map((_, k) => p[k] * u + q[k] * v + r[k] * w);
      (!best || R[id] * seite > best[id] * seite) && (best = R);
    }
    if (best) return best;
    let R = nah.slice(); R[ia] = a; R[ib] = b; return R;
  }
  /* Öffnung: Fläche nach innen versetzen und Wände ziehen */
  function mulde(u, D, ax, seite, P, tief, boden, wand, ao = 0.5, schr = 0) {
    let id = ACHSE[ax][2], orig = D, [rest, inn] = schnitt(D, ax, seite, P), Q = P.map((q) => lot(orig, ax, seite, q[0], q[1])), n = Q.length;
    let ti = inn.map((t) => t.map((v) => { let w = v.slice(); w[id] -= seite * tief; boden != null && (w[6] = boden); w[8] = ao; return w; }));
    netzIn(u, ti);
    for (let i = 0; i < n; i++) {
      let a = Q[i], b = Q[(i + 1) % n], c = b.slice(0, 3), d = a.slice(0, 3); c[id] -= seite * tief; d[id] -= seite * tief;
      u.quad(a.slice(0, 3), b.slice(0, 3), c, d, wand, ao + 0.2);
    }
    return rest;
  }

  /* Öffnungen der Zubehör-Frontschürzen, gleiche Umrisse wie auf der Lackfläche */
  var OEFF = (() => {
    let s = (a, y0, b, y1) => [[-a, y0], [-b, y1], [b, y1], [a, y0]];
    return { 1: [[s(.46,.21,.4,.37)], [[[.54,.23],[.53,.35],[.72,.35],[.74,.25]]]], 2: [[], [[[.5,.2],[.46,.4],[.06,.4],[.1,.2]]]], 3: [[s(.55,.2,.48,.42)], [[[.62,.22],[.6,.38],[.74,.36],[.76,.24]]]], 4: [[s(.6,.19,.5,.43)], []], 5: [[s(.44,.2,.42,.41)], []], 6: [[s(.62,.21,.58,.38)], []],
      7: [[[[-.66,.24],[-.3,.42],[.3,.42],[.66,.24],[.3,.19],[-.3,.19]]], []], 8: [[s(.7,.21,.7,.33)], []], 9: [[s(.52,.19,.46,.43)], [[[.6,.22],[.58,.4],[.75,.37],[.77,.24]]]], 10: [[s(.5,.19,.55,.41)], [[[.61,.2],[.63,.4],[.72,.38],[.76,.22]]]], 11: [[s(.18,.18,.2,.44)], [[[.27,.19],[.28,.4],[.46,.38],[.5,.19]], [[.57,.2],[.56,.35],[.74,.33],[.76,.22]]]], 12: [[s(.7,.18,.56,.44)], []] };
  })();

  function Jg(s, t, e = 1) {
    let b = s.b, B = b.bau, n = Kg(b, t), { p: teile, Lh: Lh, zF, zR, Ra } = n, u = new ih(), yb = n.yb(), H = [], R = [];
    /* ---- Rumpf */
    let fein = !!e, lin = (k, f) => Array.from({ length: k + 1 }, (_, i) => f(i / k)),
      us = [...lin(fein ? 13 : 5, (q) => q), ...lin(fein ? 34 : 12, (q) => 1 + q).slice(1), ...lin(fein ? 11 : 5, (q) => 2 + q).slice(1)],
      vs = [...lin(fein ? 13 : 5, (q) => q), ...(fein ? [...B.fp.map((q) => (q[0] - yb) / (B.hn - (B.rv ?? 0.045) - yb)), ...B.rp.map((q) => (q[0] - yb) / (b.dk - 0.04 - yb)), ...(B.kante || []).flatMap((k) => [k[0], k[0] - 0.03])] : [])].filter((q) => q >= 0 && q <= 1).sort((a, c) => a - c).filter((q, i, A) => !i || q - A[i - 1] > 0.018),
      kap = fein ? [0.05, 0.13, 0.23, 0.35, 0.48, 0.62, 0.8, 1] : [0.2, 0.5, 1], bz = fein ? [0.25, 0.5, 0.75, 1] : [0.5, 1];
    vs[vs.length - 1] = 1;
    let rad = (q, z) => (q <= 1 ? gt(B.rv ?? 0.045, B.rs ?? 0.04, be(0.35, 1, q)) : q >= 2 ? gt(B.rs ?? 0.04, B.rh ?? 0.035, be(0.2, 0.7, q - 2)) : B.rs ?? 0.04),
      spalte = us.map((q) => {
        let Z = [], fest = (y0) => { let p = n.ring(y0, q); return [p, n.top0(p[0], p[1])]; }, st = 0.8;
        for (let k = 0; k < 4; k++) st = fest(st - 0.02)[1];
        let r = rad(q), yo = st - r;
        for (let v of vs) { let y = yb + v * (yo - yb), p = n.ring(y, q); Z.push([p[0], y, p[1]]); }
        let A = n.ring(yo, q), k = r * 1.05, E = [A[0] - A[2] * k, 0, A[1] - A[3] * k]; q === 0 && (E[0] = 0); q === 3 && (E[0] = 0);
        E[0] = Math.max(0, E[0]); E[1] = n.top0(E[0], E[2]);
        let Ko = [A[0], Math.min(st, E[1]) + 0.0, A[1]];
        for (let w of bz) Z.push([0, 1, 2].map((j) => (1 - w) ** 2 * [A[0], yo, A[1]][j] + 2 * w * (1 - w) * Ko[j] + w * w * E[j]));
        for (let w of kap) { let x = E[0] * (1 - w); Z.push([x, n.top0(x, E[2]), E[2]]); }
        return Z;
      }),
      M = spalte[0].length, ka = vs.length + bz.length, un = new ih();
    un.grid(us.length, M, (i, j) => { let q = spalte[i][j], y = q[1]; return [q[0], y, q[2], -1, j < vs.length ? 0.5 + 0.5 * be(yb, yb + 0.22, y) : 1]; }, 0, !1, !0);
    fein && glaetten(un);
    let rumpf = netzAus(un).filter((t2_) => !t2_.every((v) => v[2] < B.zw - 0.22 && v[2] > B.zd + 0.16 && Math.abs(v[0]) < n.hwS(v[2], n.S(v[2])) - 0.14));
    /* ---- Kabine */
    let ug = [...lin(fein ? 12 : 5, (q) => q), ...lin(fein ? 10 : 4, (q) => 1 + q).slice(1), ...lin(fein ? 12 : 5, (q) => 2 + q).slice(1)], vg = fein ? [0, 0.12, 0.26, 0.4, 0.54, 0.68, 0.8, 0.9] : [0, 0.45, 0.9], kd = fein ? [0.1, 0.25, 0.45, 0.7, 1] : [0.4, 1],
      sg = ug.map((q) => {
        let Z = vg.map((v) => n.kab(q, v)), A = Z[Z.length - 1], K = n.kab(q, 1), nv = q < 1 ? superE(q, 2)[1] : q > 2 ? superE(3 - q, 2)[1] : 0, dr = B.dr ?? 0.085,
          E = [Math.max(0, K[0] - dr * Math.sqrt(1 - nv * nv)), 0, K[2] - (q < 1 ? 1 : -1) * nv * dr * 1.1]; (q === 0 || q === 3) && (E[0] = 0);
        E[1] = n.dach(E[0], E[2]);
        for (let w of bz) Z.push([0, 1, 2].map((j) => (1 - w) ** 2 * A[j] + 2 * w * (1 - w) * K[j] + w * w * E[j]));
        for (let w of kd) { let x = E[0] * (1 - w); Z.push([x, n.dach(x, E[2]), E[2]]); }
        return Z;
      }), uk = new ih();
    uk.grid(ug.length, sg[0].length, (i, j) => [...sg[i][j], j < vg.length ? vg[j] : j < vg.length + bz.length ? gt(0.9, 1.05, bz[j - vg.length]) : 2, j === 0 ? 0.75 : 1], b.soft ? 2 : 0, !1, !0);
    fein && glaetten(uk);
    let kabine = netzAus(uk);
    /* C-Säule läuft ohne Knick in die Flanke */
    if (!b.soft) for (let t_ of kabine) for (let v of t_) { let k = (1 - be(0, 0.3, (v[1] - n.S(v[2])) / (b.H - n.S(v[2])))) * be(B.saum ?? -0.4, (B.saum ?? -0.4) - 0.35, v[2]) * be(0.5, 0.8, Math.abs(v[3])) * 0.85; if (k > 0) { let w = [Math.sign(v[3]) * 0.985, 0.17, 0]; for (let j = 0; j < 3; j++) v[3 + j] = gt(v[3 + j], w[j], k); let m = Math.hypot(v[3], v[4], v[5]); v[3] /= m; v[4] /= m; v[5] /= m; } }
    /* ---- Scheiben */
    let glas = (ax, se, aussen, scheiben, rand = 2, wo) => {
        let [r0, i0] = schnitt(kabine, ax, se, aussen, wo), d = i0;
        for (let P of scheiben) { let [r1, i1] = schnitt(d, ax, se, P); d = r1; for (let t_ of i1) for (let v of t_) { v[6] = 0; v[7] = 0.05; v[8] = 1; } H.push(...i1); }
        for (let t_ of d) for (let v of t_) { v[6] = rand; v[7] = -1; v[8] = 0.9; }
        H.push(...d); kabine = r0;
      },
      kl = (t_) => t_.map((v) => v.slice()), uW = B.uW ?? 0.6, uS = B.uS ?? 0.79, uH = B.uH ?? (b.t === "coupe" ? 0.52 : 0.62);
    /* Front- und Heckscheibe: Umriss über Breite und Höhenlage der Kabine */
    for (let hi of [0, 1]) {
      let [v0, v1] = (hi ? B.vh : B.vw) || (hi ? [0.16, 0.86] : [0.1, 0.9]), uu = hi ? uH : uW, rd = fein ? 0.05 : 0.01,
        um = (du, dv) => { let q = (v) => n.kab(hi ? 3 - uu - du : uu + du, v)[0] , P = []; for (let k of [v0 - dv, gt(v0, v1, 0.5), v1 + dv]) P.push([q(k), k]); return [...P, ...P.map((p) => [-p[0], p[1]]).reverse()]; }, rund = (P) => glatt(P, rd),
        zm = (B.zf + B.zr) / 2, wo = (t_) => (hi ? t_[0][2] < zm : t_[0][2] > zm);
      glas("v", hi ? -1 : 1, rund(um(0.02, 0.028)), [rund(um(0, 0))], hi && b.soft ? 2 : 9, wo);
    }
    for (let sx of [1, -1]) {
      let [z0, z1, rr = 0.06] = B.dlo, v0 = B.v0 ?? 0.13, v1 = B.v1 ?? 0.89, G = 0.014, zug = (z, v) => { let q = 1 + n.suche((w) => n.kab(1 + w, v)[2], z), kk = n.kab(q, v); if (z < n.kab(2, v)[2]) { q = 2 + n.suche((w) => n.kab(2 + w, v)[2], z); kk = n.kab(q, v); } if (z > n.kab(1, v)[2]) { q = n.suche((w) => n.kab(w, v)[2], z); kk = n.kab(q, v); } return [z, kk[1]]; },
        vz = kurve([[0, 0], [0.5, 0.5], [1, 1]]), A = (v) => { let q = n.kab(uS, v); return q[2]; },
        fen = (za, zb, ra) => {                                    // za, zb: Vorder- und Hinterkante über v
          let P = [], N = fein ? 6 : 2;
          for (let i = 0; i <= N; i++) { let z = gt(za(v0), zb(v0), i / N); P.push(zug(z, v0)); }
          for (let i = 1; i < 4; i++) { let v = gt(v0, v1, i / 4); P.push(zug(zb(v), v)); }
          for (let i = N; i >= 0; i--) { let z = gt(za(v1), zb(v1), i / N); P.push(zug(z, v1)); }
          for (let i = 3; i > 0; i--) { let v = gt(v0, v1, i / 4); P.push(zug(za(v), v)); }
          return P;
        },
        ecke = (P, zr, r) => (fein ? glattZ(P, zr, r) : P),
        rueck = (v) => gt(z0, z1, (v - v0) / (v1 - v0)) - (B.dbau ?? 0) * Math.sin((Math.PI * (v - v0)) / (v1 - v0)), bp = B.bp, bn = (v) => bp + (B.bs ?? 0.03) * (0.5 - v) * 2,
        F = [], tz = b.dr === 4 ? B.bp2 : null;
      F.push(ecke(fen(A, (v) => bn(v) + G), 1, 0.02));
      if (tz != null) { F.push(ecke(fen((v) => bn(v) - G, (v) => (B.quart ? tz : Math.max(tz, rueck(v))) + (B.quart ? G : 0)), 1, B.quart ? 0.02 : rr)); B.quart && F.push(ecke(fen(() => tz - G, rueck), 1, rr)); }
      else B.solo || F.push(ecke(fen((v) => bn(v) - G, rueck), 1, rr));
      let ganz = B.solo ? weite(F[0], 0.02) : weite(ecke(fen(A, tz != null && !B.quart ? (v) => Math.max(tz, rueck(v)) : rueck), 1, rr), 0.017);
      glas("x", sx, ganz, F, b.soft ? 9 : 9);
    }
    for (let t_ of kabine) for (let v of t_) v[7] = -1;
    H.push(...kabine);
    netzIn(u, H);
    /* ---- Radhäuser */
    let lippe = [];
    for (let z of [zF, zR]) for (let sx of [1, -1]) {
      let N = fein ? 26 : 10, Rk = Ra + (B.rk ?? 0), P = lin(N, (q) => { let w = gt(-0.5, Math.PI + 0.5, q); return [z + Math.cos(w) * Rk, b.wr + Math.sin(w) * Rk]; });
      let vor = rumpf, X = P.map((q) => (q[1] < yb ? null : lot(vor, "x", sx, q[0], q[1])));
      [rumpf] = schnitt(rumpf, "x", sx, [...P, [P[P.length - 1][0], 0.02], [P[0][0], 0.02]]);
      let gut = P.map((q, i) => [q, X[i]]).filter((q) => q[1]), xi = sx * b.W * 0.29;
      if (gut.length < 3) continue;
      let gi = (off, dx) => gut.map(([q, k]) => { let w = Math.atan2(q[1] - b.wr, q[0] - z); return [k[0] + sx * dx, b.wr + Math.sin(w) * (Rk + off), z + Math.cos(w) * (Rk + off)]; }),
        Z = fein ? [gi(0.022, 0.0005), gi(0.01, 0.006), gi(0, 0.0065), gi(-0.006, 0.001), gi(-0.006, -0.035)] : [gi(0, 0), gi(-0.006, -0.03)];
      u.grid(gut.length, Z.length, (i, j) => [...Z[j][i], -1, j > 3 ? 0.4 : 0.95], 0, sx > 0);
      let y0 = gut.map((_, i) => [Z[Z.length - 1][i], [xi, Z[Z.length - 1][i][1], Z[Z.length - 1][i][2]]]);
      u.grid(gut.length, 2, (i, j) => [...y0[i][j], -1, 0.25], 9, sx > 0);
      for (let i = 0; i < gut.length - 1; i++) u.tri(y0[i][1], y0[i + 1][1], [xi, yb, z], 9, -1, 0.2);
    }
    /* Unterboden */
    let zk = [...new Set([-Lh + n.rp(yb) + 0.03, zR - Ra, zR - Ra + 0.01, zR + Ra - 0.01, zR + Ra, zF - Ra, zF - Ra + 0.01, zF + Ra - 0.01, zF + Ra, Lh - n.fp(yb) - 0.04])].sort((a, c) => a - c);
    u.grid(zk.length, 2, (i, j) => { let z = zk[i], rad_ = Math.min(Math.abs(z - zF), Math.abs(z - zR)) < Ra - 0.002; return [j ? 0 : rad_ ? b.W * 0.29 : n.hw(z, yb) - 0.006, yb + 0.004, z, -1, 0.3]; }, 9, !1, !0);
    let vorn = (() => { let D = rumpf; return (x, y) => lot(D, "z", 1, x, y)[2]; })();
    /* ---- Öffnungen vorn und Kennzeichenmulde hinten */
    if (fein) {
      let T = b.lh ?? b.hn - 0.135, ht = Math.min(1, Math.max(0.62, (T - 0.125 - 0.19) / 0.25)), sk = (P) => P.map((q) => [q[0], 0.19 + (q[1] - 0.19) * ht]), fr = teile.front || 0,
        off = (P, tief) => { rumpf = mulde(u, rumpf, "z", 1, P, tief, null, 2, 0.62); };
      if (!fr) for (let P of b.mo || []) { let Q = glatt(P, 0.03); P[0][0] > 0 ? [1, -1].forEach((k) => off(sk(Q.map((q) => [k * q[0], q[1]])), 0.05)) : off(sk(Q), 0.07); }
      else { let [m, se] = OEFF[fr] || [[], []]; m.forEach((P) => off(sk(P), 0.08)); se.forEach((P) => [1, -1].forEach((k) => off(sk(P.map((q) => [k * q[0], q[1]])), 0.06))); }
      let y0 = T - 0.005, G = b.gr;
      if (G) {
        let w = G.w, h = G.h / 2, A = G.t === "wing" ? [[-w * 0.68, y0 - h + 0.014], [-w * 0.94, y0 + h - 0.014], [w * 0.94, y0 + h - 0.014], [w * 0.68, y0 - h + 0.014]] : G.t === "frame" ? [[-w + 0.014, y0 - h + 0.013], [-w, y0 + h - 0.013], [w, y0 + h - 0.013], [w - 0.014, y0 - h + 0.013]] : [[-w, y0 - h], [-w, y0 + h], [w, y0 + h], [w, y0 - h]];
        if (G.t === "split") for (let k of [1, -1]) off(glatt([[k * 0.055, y0 - h], [k * 0.035, y0 + h], [k * w, y0 + h * 0.95], [k * (w - 0.03), y0 - h]], 0.018), 0.045);
        else off(glatt(A, Math.min(0.03, h * 0.8)), G.t === "slim" ? 0.03 : 0.04);
      }
      if (b.slots) off([[-0.37, T - 0.003], [-0.37, T + 0.027], [0.37, T + 0.027], [0.37, T - 0.003]], 0.03);
      let I = b.th ?? b.dk - 0.17, py = B.py ?? Math.min(0.56, I - 0.155);
      rumpf = mulde(u, rumpf, "z", -1, glatt([[-0.25, py - 0.12], [-0.235, py + 0.12], [0.235, py + 0.12], [0.25, py - 0.12]], 0.025), 0.022, null, 1, 0.85);
      let schild = (se, y, z) => { let w = 0.177, h = 0.091, d = se * 0.006, k = 0.02; u.quad(...(se > 0 ? [[-w, y - h, z + d], [w, y - h, z + d], [w, y + h, z + d - k], [-w, y + h, z + d - k]] : [[w, y - h, z + d], [-w, y - h, z + d], [-w, y + h, z + d], [w, y + h, z + d]]), 0, 1); u.hex([[-w, y - h, z - se * 0.02], [w, y - h, z - se * 0.02], [w, y + h, z - se * 0.02 - (se > 0 ? k : 0)], [-w, y + h, z - se * 0.02 - (se > 0 ? k : 0)], [-w, y - h, z + d * 0.9], [w, y - h, z + d * 0.9], [w, y + h, z + d * 0.9 - (se > 0 ? k : 0)], [-w, y + h, z + d * 0.9 - (se > 0 ? k : 0)]], 2, 0.8); };
      let vy = B.vy ?? (b.trim ? 0.512 : Math.min(0.47, T - 0.135)); b.vy = vy; b.py = py;
      schild(1, vy, Math.max(...[0, 0.17].flatMap((x) => [-0.09, 0, 0.09].map((q) => vorn(x, vy + q) + (q + 0.09) * 0.11))) + (B.band ? 0.018 : 0.006));
      schild(-1, py, -Lh + n.rp(py) + 0.018);
      /* Kiemen und Lufteinlässe an der Seite */
      for (let P of B.kiemen || []) for (let k of [1, -1]) rumpf = mulde(u, rumpf, "x", k, glatt(P, 0.018), 0.02, 9, 1, 0.7);
      zier(u, b, B, n, rumpf, H, kabine);
    }
    netzIn(u, rumpf);
    return (jg(u, s, n, t, e), e2(u, s, n, t, e), { geo: u.geo(), S: n });
  }
  /* Ecken nur an der Hinterkante groß runden */
  function glattZ(P, _, r) {
    let zmin = Math.min(...P.map((q) => q[0])), zmax = Math.max(...P.map((q) => q[0])), n = P.length, winkel = P.map((b, i) => { let a = P[(i + n - 1) % n], c = P[(i + 1) % n], u = [b[0] - a[0], b[1] - a[1]], v = [c[0] - b[0], c[1] - b[1]]; return Math.abs(Math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1])); }), R = [];
    let E = P.map((q, i) => i).filter((i) => winkel[i] > 0.42);
    let Q = P.filter((q, i) => { let nah = E.find((k) => k !== i && Math.hypot(P[k][0] - q[0], P[k][1] - q[1]) < (P[k][0] < zmin + (zmax - zmin) * 0.5 ? r : 0.02) * 1.05); return E.includes(i) || nah === undefined; });
    n = Q.length;
    for (let i = 0; i < n; i++) {
      let a = Q[(i + n - 1) % n], b = Q[i], c = Q[(i + 1) % n], u = [b[0] - a[0], b[1] - a[1]], v = [c[0] - b[0], c[1] - b[1]], w = Math.abs(Math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1]));
      if (w < 0.42) { R.push(b); continue; }
      let g = b[0] < zmin + (zmax - zmin) * 0.5 ? r : 0.02, zu = (p) => { let d = Math.hypot(p[0] - b[0], p[1] - b[1]) || 1, k = Math.min(g, d * 0.48) / d; return [b[0] + (p[0] - b[0]) * k, b[1] + (p[1] - b[1]) * k]; }, s = zu(a), t = zu(c), N = g > 0.03 ? 5 : 3;
      for (let k = 0; k <= N; k++) { let q = k / N; R.push([(1 - q) ** 2 * s[0] + 2 * q * (1 - q) * b[0] + q * q * t[0], (1 - q) ** 2 * s[1] + 2 * q * (1 - q) * b[1] + q * q * t[1]]); }
    }
    return R;
  }
  /* Griffe, Wischer, Stoßleisten, Zierrahmen, Antenne */
  function zier(u, b, B, n, rumpf, glasH, kabine) {
    let leiste = (Q, hoch, dick, mat, zu = !0) => {                    // Leiste entlang der Flanke
      for (let sx of [1, -1]) {
        let P = Q.map(([z, y]) => lot(rumpf, "x", sx, z, y)), N = P.length;
        u.grid(N, 5, (i, j) => { let p = P[i], en = zu && (i === 0 || i === N - 1) ? 0.1 : 1, k = [[-0.5, -0.004], [-0.42, 1], [0, 1.12], [0.42, 1], [0.5, -0.004]][j]; return [p[0] + sx * k[1] * (k[1] < 0 ? 1 : dick * en), p[1] + k[0] * hoch, p[2], -1, 0.95]; }, mat, sx < 0);
      }
    }, strecke = (a, c, N) => Array.from({ length: N + 1 }, (_, i) => gt(a, c, i / N));
    if (B.stoss) { let [y, h, m] = B.stoss; leiste(strecke(n.zF - n.Ra - 0.05, n.zR + n.Ra + 0.05, 14).map((z) => [z, y]), h, 0.012, m ?? 2); }
    if (B.schweller) { let [y, h, m] = B.schweller; leiste(strecke(n.zF - n.Ra - 0.02, n.zR + n.Ra + 0.02, 14).map((z) => [z, y]), h, B.schweller[3] ?? 0.012, m); }
    /* umlaufende Bänder an Front und Heck, Frontlippe */
    let band = (hinten, y, h, dick, mat, bis = 0.93) => u.grid(15, 5, (i, j) => { let q = (i / 14) * bis, yy = y + [-0.5, -0.4, 0, 0.4, 0.5][j] * h, p = n.ring(yy, hinten ? 3 - q : q), k = [-0.004, dick, dick * 1.1, dick, -0.004][j] * (i === 14 ? 0.2 : 1); return [q === 0 ? 0 : p[0] + p[2] * k, yy, p[1] + p[3] * k, -1, 0.95]; }, mat, !!hinten, !0);
    for (let q of B.band || []) (q[4] !== "v" || !n.p.front) && (q[4] !== "h" || !n.p.rear) && band(q[4] === "h", q[0], q[1], q[2], q[3]);
    if (B.lippe && !n.p.front) { let [y0, vor, mat] = B.lippe; u.grid(15, 5, (i, j) => { let q = (i / 14) * 0.94, p = n.ring(y0, q), k = [0, 0.4, 1, 1, -2][j] * vor * (1 - 0.6 * (i / 14) ** 4), yy = [y0, y0 - 0.02, y0 - 0.055, y0 - 0.072, y0 - 0.072][j]; return [q === 0 ? 0 : p[0] + p[2] * k * 0.5, yy, p[1] + p[3] * k, -1, 0.85]; }, mat, !1, !0); }
    /* Türgriffe */
    let gz = B.griff || (b.dr === 4 ? [[B.bp + 0.12, -0.1], [B.bp2 + 0.14, -0.1]] : [[B.bp + 0.13, -0.1]]);
    for (let [z, dy] of gz) for (let sx of [1, -1]) {
      let p = lot(rumpf, "x", sx, z, n.S(z) + dy), hoch = B.griffH ? [0.02, 0.06] : [0.082, 0.0145];
      u.grid(9, 5, (i, j) => { let w = (i / 8) * 6.2832, k = [0, 0.55, 0.85, 1, 1][j], h = [1, 0.96, 0.75, 0.3, -0.3][j]; return [p[0] + sx * h * 0.02, p[1] + Math.sign(Math.sin(w)) * Math.abs(Math.sin(w)) ** 0.6 * hoch[1] * k, p[2] + Math.sign(Math.cos(w)) * Math.abs(Math.cos(w)) ** 0.6 * hoch[0] * k, -1, 0.95]; }, B.griffM ?? 1, sx > 0);
    }
    /* Scheibenwischer */
    for (let [x0, x1, h] of [[0.42, -0.12, 0.012], [-0.1, -0.6, 0.012]]) {
      let P = strecke(0, 1, 7).map((k) => { let x = gt(x0, x1, k), q = n.suche((w) => -n.kab(w, 0.13 + k * 0.05)[0], -Math.abs(x)), p = n.kab(q, 0.13 + k * 0.07); return [x, p[1] + h, p[2] + 0.006]; });
      u.grid(P.length, 3, (i, j) => [P[i][0], P[i][1] + [0, 0.012, 0][j], P[i][2] + [-0.011, 0, 0.011][j], -1, 0.8], 9, !1);
    }
    if (B.ant) { let [x, z] = B.ant, y = n.top(z) - 0.01; u.hex([[x - 0.004, y, z - 0.004], [x + 0.004, y, z - 0.004], [x + 0.004, y, z + 0.004], [x - 0.004, y, z + 0.004], [x - 0.002, y + 0.2, z - 0.16], [x + 0.002, y + 0.2, z - 0.16], [x + 0.002, y + 0.203, z - 0.156], [x - 0.002, y + 0.203, z - 0.156]], 9); }
  }

  /* Serienspoiler: durchgehender Bügel oder Brett auf Stützen */
  function serienSpoiler(s, e, art, n) {
    let b = e.b, l = b.W / 2, zh = -e.Lh + e.rp(b.dk - 0.03), N = n ? 18 : 8, prof = [[0, 0], [0.08, 0.5], [0.35, 0.62], [0.75, 0.3], [1, 0], [0.7, -0.22], [0.3, -0.36], [0.06, -0.28], [0, 0]],
      buegel = (h, w, c, t, fuss, zoff = 0.03, pf = 0.02) => {
        let y0 = e.top0(0, zh + 0.12), r = Math.min(h * 0.75, 0.13), P = [], len = w - r;
        for (let i = 0; i <= 6; i++) P.push([(len * i) / 6, y0 + h - pf * (i / 6) ** 2, 0, 1, 0]);
        for (let i = 1; i <= 5; i++) { let a = (i / 5) * 1.35; P.push([len + Math.sin(a) * r, y0 + h - pf - r + Math.cos(a) * r, Math.sin(a), Math.cos(a), i / 10]); }
        let q = P[P.length - 1], yf = e.top0(q[0] + 0.02, zh + 0.2) - 0.02; for (let i = 1; i <= 4; i++) P.push([q[0] + 0.022 * (i / 4), gt(q[1], yf, i / 4), 1, 0.12, 0.5 + i / 8]);
        s.grid(P.length, prof.length, (i, j) => { let [x, y, nx, ny, k] = P[i], ch = c * (1 + (fuss - 1) * k), z0 = zh + zoff + c * 0.75 + (fuss - 1) * c * k * 0.9, [a, d] = prof[j]; return [Math.max(0, x + nx * d * t), y + ny * d * t + (1 - k) * (1 - a) * -0.018, z0 - a * ch, -1, 1]; }, 4, !0, !0);
      },
      brett = (h, w, c, t, stuetz, end, sb) => {
        let y0 = e.top0(0, zh + 0.12), z0 = zh + 0.02 + c;
        s.grid(9, prof.length, (i, j) => { let [a, d] = prof[j]; return [(w * i) / 8, y0 + h + d * t - (1 - a) * 0.02 - 0.012 * (i / 8) ** 2, z0 - a * c, -1, 1]; }, 4, !0, !0);
        for (let k of [1, -1]) {
          let hx = (x, br, ya, yb, za, zb, zc, zd, m = 4) => s.hex([[x - br, ya, za], [x + br, ya, za], [x + br, ya, zb], [x - br, ya, zb], [x - br, yb, zc], [x + br, yb, zc], [x + br, yb, zd], [x - br, yb, zd]], m);
          for (let sx of stuetz) { let x = k * w * sx; hx(x, sb, e.top0(x, zh + 0.1) - 0.02, y0 + h, zh + 0.05, zh + 0.05 + c * 1.1, z0 - c * 0.85, z0 - c * 0.15); }
          if (end) hx(k * (w + 0.008), 0.009, y0 + h - end * 0.75, y0 + h + end * 0.35, z0 - c * 1.02, z0 + 0.01, z0 - c * 1.05, z0 - 0.03);
        }
      };
    ({ flach: () => buegel(0.075, l * 0.8, 0.13, 0.03, 1.15), integra: () => buegel(0.15, l * 0.78, 0.16, 0.03, 1.45), impreza: () => buegel(0.15, l * 0.8, 0.17, 0.045, 1.2), eclipse: () => buegel(0.15, l * 0.76, 0.15, 0.036, 1.5), wankel: () => buegel(0.115, l * 0.82, 0.15, 0.03, 1.35), supra: () => buegel(0.235, l * 0.74, 0.19, 0.042, 1.75, 0.03, 0.03),
      evo: () => brett(0.23, l * 0.86, 0.2, 0.034, [0.97], 0.12, 0.022), gtr: () => brett(0.2, l * 0.86, 0.17, 0.028, [0.6], 0.075, 0.034), lippe: () => buegel(0.03, l * 0.72, 0.11, 0.024, 1.05, 0.0, 0.008) })[art]();
  }
