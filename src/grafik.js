  /* ------------------------------------------------------------------
     Grafikstufen und Fernmodelle.
     ------------------------------------------------------------------ */
  /* Stufe nach Grafikchip; der Rest regelt sich über die Auflösung */
  function grafikChip(gl) {
    let n = "";
    try { let e = gl.getExtension("WEBGL_debug_renderer_info"); n = String(gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); } catch {}
    let m, handy = matchMedia("(pointer:coarse)").matches, s = "mittel";
    if (/swiftshader|llvmpipe|software/i.test(n)) s = "niedrig";
    else if ((m = n.match(/adreno\D*(\d{3})/i))) s = +m[1] >= 730 ? "hoch" : +m[1] < 612 ? "niedrig" : "mittel";
    else if (/immortalis|mali-g(71[05]|72\d|6[1-9]5|925)/i.test(n)) s = "hoch";
    else if (/mali-(t|4|g31|g51|g52)|powervr (sgx|ge)/i.test(n)) s = "niedrig";
    else if (/xclipse 9/i.test(n)) s = "hoch";
    else if (!handy && !/intel.*(hd|uhd)|mali|adreno/i.test(n)) s = "hoch";
    return { name: n, stufe: s };
  }
  var GRAFIK = { chip: null, stufe: "mittel" };
  var grafikStufe = (q) => (q === "auto" ? GRAFIK.stufe : q);
  /* Vereinfachtes Auto: Ecken in Würfel der Kantenlänge z zusammenlegen, entartete Dreiecke fallen weg */
  function fernModell(g, z) {
    let P = g.attributes.position.array, N = g.attributes.normal.array, A = g.attributes.aA.array, W = g.attributes.aW.array, n = W.length,
      zelle = new Map(), id = new Int32Array(n), ort = [], ecke = new Map(), po = [], no = [], aa = [], ww = [], ix = [], ev = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      let r = W[i] > .5 ? z * .8 : z, k = ((Math.round(P[i * 3] / r) + 512) * 1024 + Math.round(P[i * 3 + 1] / r) + 512) * 1024 + Math.round(P[i * 3 + 2] / r) + 512, q = k * 10 + W[i], c = zelle.get(q);
      c === void 0 && (zelle.set(q, (c = ort.length)), ort.push([0, 0, 0, 0]));
      let o = ort[c]; (o[0] += P[i * 3]), (o[1] += P[i * 3 + 1]), (o[2] += P[i * 3 + 2]), o[3]++; id[i] = c;
    }
    for (let i = 0; i < n; i += 3) {
      if (id[i] === id[i + 1] || id[i + 1] === id[i + 2] || id[i] === id[i + 2]) continue;
      for (let j = i; j < i + 3; j++) {
        let x = N[j * 3], y = N[j * 3 + 1], w = N[j * 3 + 2], ax = Math.abs(x), ay = Math.abs(y), aw = Math.abs(w), d = ax > ay && ax > aw ? (x > 0 ? 0 : 1) : ay > aw ? (y > 0 ? 2 : 3) : w > 0 ? 4 : 5,
          k = (id[j] * 24 + Math.round(A[j * 3])) * 6 + d, e = ecke.get(k);
        if (e === void 0) { ecke.set(k, (e = ww.length)); let o = ort[id[j]]; po.push(o[0] / o[3], o[1] / o[3], o[2] / o[3]); no.push(0, 0, 0); aa.push(A[j * 3], A[j * 3 + 1], A[j * 3 + 2]); ww.push(W[j]); }
        (no[e * 3] += x), (no[e * 3 + 1] += y), (no[e * 3 + 2] += w); ix.push(e);
      }
    }
    let t = new ge();
    (t.setAttribute("position", new Yt(po, 3)), t.setAttribute("normal", new Yt(no, 3)), t.setAttribute("aA", new Yt(aa, 3)), t.setAttribute("aW", new Yt(ww, 1)), t.setIndex(ix), (t.boundingSphere = g.boundingSphere.clone()));
    return t;
  }
