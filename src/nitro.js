  /* ------------------------------------------------------------------
     Nitro: Zündschlag, Düsengrollen, Ablassen. Alles aus gefiltertem, übersteuertem Rauschen,
     das Grollen flattert wie ein Nachbrenner.
     art 0 Grollen (Schleife), 1 Strahl (Schleife), 2 Zünden, 3 Ablassen
     ------------------------------------------------------------------ */
  function nitroTon(c, art) {
    let sr = 32000, N = Math.floor(sr * [2.2, 1.7, .75, .6][art]), b = c.createBuffer(1, N, sr), y = b.getChannelData(0), z = Me(art * 53 + 11), R = new Float32Array(N), sum = 0, mx = 0;
    for (let i = 0; i < N; i++) R[i] = z() * 2 - 1;
    if (art < 2) {
      let l1 = 0, l2 = 0, h = 0, fl = 0, a = art ? .62 : .085, d = art ? .16 : .006;
      for (let g = 0; g < 2; g++) for (let i = 0; i < N; i++) {
        l1 += a * (R[i] - l1); l2 += a * (l1 - l2); h += d * (l2 - h); fl += .0042 * (R[(i * 7) % N] - fl);
        let m = art ? 1 + 5 * fl : Math.max(.12, 1 + 17 * fl);
        g && (y[i] = Math.tanh((l2 - h) * m * (art ? 1.6 : 9)));
      }
    } else {
      let l1 = 0, l2 = 0, h = 0, ph = 0;
      for (let i = 0; i < N; i++) {
        let t = i / sr, a = art === 2 ? .05 + .5 * Math.min(1, t / .32) ** 1.6 : .75 * Math.exp(-t * 4) + .1;
        l1 += a * (R[i] - l1); l2 += a * (l1 - l2); h += (art === 2 ? .012 : .14) * (l2 - h);
        let e = art === 2 ? Math.min(1, .25 + t / .16) * Math.exp(-Math.max(0, t - .2) * 7) : Math.min(1, t / .006) * Math.exp(-t * 6.5);
        ph += (6.2832 * (46 + 95 * Math.exp(-t * 17))) / sr;
        y[i] = Math.tanh((l2 - h) * e * (art === 2 ? 4.2 : 2.6) + (art === 2 ? 1.5 * Math.sin(ph) * Math.exp(-t * 9) * Math.min(1, t / .003) : 0)) * Math.min(1, (N - i) / 1500);
      }
    }
    for (let i = 0; i < N; i++) { sum += y[i] * y[i]; mx = Math.max(mx, Math.abs(y[i])); }
    let k = art < 2 ? .2 / Math.sqrt(sum / N) : .92 / mx; for (let i = 0; i < N; i++) y[i] *= k;
    return b;
  }
