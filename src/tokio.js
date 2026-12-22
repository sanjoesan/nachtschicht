  /* ------------------------------------------------------------------
     Tokio: Themen, Höhenprofil und eigene Bauten für die OSM-Strecken
     ------------------------------------------------------------------ */
  var tokioListe = (ce) =>
    [...TOKIO, ...STADT].map((d) => ce(d.id, d.name, d.type, d.theme, d.type === "drag" ? 2600 : d.r || 60, d.pts, { W: d.W || 9, len: d.len, echt: d }));
  var TOKIO_THEMEN = {
    shuto: { // Stadtautobahn zwischen Hochhäusern
      edges: ["jersey", "schall", "jersey", "schall", "rail2", "schall"], fog: "#141a2b", fd: .0027, lamp: "#ffc88a", amb: "#1c2438", sky: [44, 128], acc: "#ff4a6a", acc2: "#36c5ff",
      wall: "#6a7278", wall2: "#8a9298", walk: "#3a4046", edge: "jersey", both: 1, bw: [13, 26], bh: [22, 52], mix: ["bld"], styles: [0, 0, 1, 4, 1, 0], tints: ["#4a5560", "#5b5a60", "#3b4656", "#6a6660"],
      sign: 2.3, cross: 0, bridge: 0, gantry: 1, neonEdge: .3, sb: { bahnhof: 3, turm: 4, rund: 3, leinwand: 4, danchi: 3, parkhaus: 2, baustelle: 2, kapsel: 2, saeule: 2 }, sbr: .4, tokio: 1,
    },
    bucht: { // Hafenautobahn und Regenbogenbrücke
      edges: ["jersey", "rail2", "schall", "jersey", "rail2"], fog: "#121c2e", fd: .0021, lamp: "#ffd9a8", amb: "#1a2640", sky: [36, 110], acc: "#5ae0ff", acc2: "#ff5ab0",
      wall: "#747c84", wall2: "#949ca4", walk: "#343b44", edge: "jersey", both: 1, bw: [18, 32], bh: [18, 44], mix: ["bld", "bld", "hall", "tree"], styles: [0, 4, 1, 2], tints: ["#4a5868", "#56606a", "#5e5c5a"],
      sign: 1.1, cross: 0, bridge: 0, gantry: 1, neonEdge: .16, sb: { bahnhof: 3, turm: 4, danchi: 3, rund: 3, baustelle: 3, parkhaus: 2, tanke: 1, leinwand: 1 }, sbr: .34, tokio: 1,
    },
    neon: { // Einkaufs- und Ausgehviertel
      edges: ["low", "fence", "glass", "jersey", "low", "rail2"], wires: 1, fog: "#1c1830", fd: .0036, lamp: "#ffe0b8", amb: "#262440", sky: [38, 110], acc: "#ff3fa4", acc2: "#38d8ff",
      wall: "#5a6068", wall2: "#7a828a", walk: "#474c54", edge: "low", bw: [9, 20], bh: [17, 44], mix: ["bld"], styles: [0, 1, 4, 0, 3], tints: ["#4c5564", "#5e5a66", "#3e4658", "#6e6668"],
      sign: 3.4, cross: 1, bridge: 1, neonEdge: .42, sb: { yokocho: 6, bahnhof: 2, saeule: 6, leinwand: 4, pachinko: 3, konbini: 3, parkhaus: 1, schrein: 1, kapsel: 1, baustelle: 1, turm: 2, rund: 2, tanke: 1 }, sbr: .46, tokio: 1,
    },
    gasse: { // enge Wohn- und Kneipengassen mit Laternen und Leitungsgewirr
      edges: ["low", "fence", "low", "rail2", "low"], lampT: "alt", wires: 1, fog: "#241a1e", fd: .0048, lamp: "#ffb070", amb: "#2c2228", sky: [22, 52], acc: "#ff5a3c", acc2: "#ffc85a",
      wall: "#5a4c46", wall2: "#6c4a3c", walk: "#443c38", edge: "low", bw: [7, 13], bh: [7, 17], mix: ["bld", "bld", "villa", "bld", "tree"], styles: [3, 1, 3, 4], tints: ["#6a5040", "#5a463c", "#4c4448", "#7a6450"],
      sign: 2, cross: 1, bridge: 0, strings: ["#ff4a2a", "#ff6a2e", "#ffd23a", "#ffffff"], neonEdge: .12, sb: { yokocho: 6, bahnhof: 2, saeule: 3, konbini: 4, schrein: 4, tanke: 1, parkhaus: 1, baustelle: 1, kapsel: 1, danchi: 1, pachinko: 1 }, sbr: .3, tokio: 1,
    },
    palast: { // Alleen an Graben, Park und Regierungsviertel
      edges: ["low", "rail2", "low", "jersey", "low"], fog: "#141e2a", fd: .0034, lamp: "#ffdcae", amb: "#1c2834", sky: [40, 120], acc: "#7ad0ff", acc2: "#ffd070",
      wall: "#6a6a62", wall2: "#56584e", walk: "#42463e", edge: "low", bw: [16, 28], bh: [18, 46], mix: ["tree", "tree", "bld", "tree", "bld"], styles: [0, 1, 4], tints: ["#5a6470", "#68665e", "#4c5866"],
      sign: .7, cross: 1, bridge: 0, neonEdge: .06, sb: { bahnhof: 3, turm: 4, rund: 2, schrein: 3, konbini: 2, danchi: 1, baustelle: 1, leinwand: 1 }, sbr: .3, kirsche: 1, tokio: 1,
    },
  };
  /* Höhenprofil: aus den OSM-Ebenen (Tunnel, Boden, Hochstraße) wird eine fahrbare Linie */
  function tokioProfil(t) {
    let d = t.def.echt, n = t.N, f = t.L / d.len0, h = new Float32Array(n), dr = (s) => (t.rev ? t.L - s * f : s * f), paar = (a) => [dr(a[0]), dr(a[1])].sort((x, y) => x - y);
    if (d.y) { // Stadtstraße: Geländehöhe, geglättet
      let m = d.y.length - 1;
      for (let i = 0; i < n; i++) { let q = lt((t.rev ? 1 - i / n : i / n) * (d.len0 / 60), 0, m), a = Math.floor(q), b = t.closed ? (a + 1) % (m + 1) : Math.min(m, a + 1); h[i] = gt(d.y[a], d.y[b], q - a); }
      let k = new Float32Array(n), w = 16;
      for (let g = 0; g < 3; g++) {
        for (let i = 0; i < n; i++) { let u = 0; for (let j = -w; j <= w; j++) u += h[t.closed ? (i + j + n) % n : lt(i + j, 0, n - 1)]; k[i] = u / (2 * w + 1); }
        h.set(k);
      }
      t.prof = h;
      return;
    }
    t.wasser = (d.wasser || []).map(paar);
    t.bruecke = d.bruecke ? paar(d.bruecke) : null;
    t.tunnels = [];
    for (let a of d.hoch) {
      let [x, y] = paar(a);
      for (let i = Math.max(0, Math.floor(x / t.ds)); i <= Math.min(n - 1, y / t.ds); i++) h[i] = a[2];
      a[2] < 0 && y - x > 44 && t.tunnels.push([Math.max(x + 6, t.closed ? 6 : 200), Math.min(y - 6, t.L - (t.closed ? 6 : 230))]);
    }
    t.tunnels = t.tunnels.filter((a) => a[1] - a[0] > 32).sort((a, b) => a[0] - b[0]);
    let z = Me(Bn(d.id) + 3), wl = z() * 6, w = 24;
    for (let g = 0; g < 3; g++) {
      let k = new Float32Array(n), sum = 0, c = 0;
      for (let i = 0; i < n; i++) {
        sum = 0; c = 0;
        for (let j = -w; j <= w; j += 2) { let q = t.closed ? (i + j + n) % n : lt(i + j, 0, n - 1); sum += h[q]; c++; }
        k[i] = sum / c;
      }
      h = k;
    }
    for (let i = 0; i < n; i++) h[i] += .55 * Math.sin((i * t.ds) / 71 + wl) * (t.closed ? 1 : 1);
    t.prof = h; t.viads = [];
    for (let i = 0, a = -1; i <= n; i++) {
      let o = i < n && h[i] > 2.6;
      if (o && a < 0) a = i;
      if (!o && a >= 0) { (i - a) * t.ds > 50 && t.viads.push([a * t.ds, Math.min(t.L, i * t.ds), "hoch"]); a = -1; }
    }
  }
  /* Schallschutzwand: Betonsockel, Rahmen, getönte Scheiben */
  function schallwand(H, y, pos, h, r, a, v, x) {
    H([0, 0], [.05, .2], r.map((c) => c * .8));
    H([.05, .2], [.17, .86], r);
    H([.17, .86], [.34, .86], r.map((c) => c * 1.1));
    let p = (v >> 3) % 3 === 0;
    H([.25, .86], [.25, 2.05], p ? [.16, .19, .2] : [.05, .085, .1], p ? 0 : .12);
    H([.25, 2.05], [.05, 2.6], p ? [.16, .19, .2] : [.06, .1, .12], p ? 0 : .12);
    y.box(pos[0], pos[1] + .8, pos[2], .07, 1.8, .06, h, [.3, .32, .33], 0, x);
  }
  /* Hängebrücke mit zwei weißen Pylonen, Tragseilen und Lichterkette */
  function haengebruecke(W) {
    let t = W.tr, [a, b] = t.bruecke, L = b - a, s1 = a + L * .143, s2 = b - L * .143, H = 46, weiss = [.62, .65, .68];
    for (let s of [s1, s2]) {
      let q = t.at(s, {}), c = W.C(s), S = c.s, y = W.yy(s), u = q.w + 2.4;
      S.by = -99;
      for (let k of [-1, 1]) {
        let p = W.at(s, k * u);
        S.box(p[0], -6, p[2], 1.5, y + 6, 2.2, q.h, weiss, .05);
        S.box(p[0], y, p[2], 1.05, H, 1.7, q.h, weiss, .16);
        for (let j = 0; j < 9; j++) S.box(p[0], y + 3 + j * 5, p[2], 1.08, .5, 1.73, q.h, [.5, .85, 1], .9);
        c.g.bill(p[0], y + H + 1, p[2], 3, [1, .1, .06], .5);
        c.g.bill(p[0], y + 12, p[2], 16, [.12, .17, .22]);
      }
      for (let z of [9.5, 27, H - 1.5]) S.beam(W.at(s, -u, z), W.at(s, u, z), .85, weiss, .14);
      S.box(q.x, -7, q.z, u + 5, 5.5, 8, q.h, [.2, .21, .22], .02);
    }
    let seil = (s) => s < s1 ? gt(1.2, H, (s - a) / (s1 - a)) - 3 * Math.sin((Math.PI * (s - a)) / (s1 - a)) : s > s2 ? gt(H, 1.2, (s - s2) / (b - s2)) - 3 * Math.sin((Math.PI * (s - s2)) / (b - s2)) : 3.2 + (H - 3.2) * Math.pow(((s - (s1 + s2) / 2) * 2) / (s2 - s1), 2),
      st = 9;
    for (let k of [-1, 1])
      for (let s = a; s < b - 1; s += st) {
        let e = Math.min(b, s + st), c = W.C(s), u = k * (t.W + 2.4), p = W.at(s, u, seil(s)), q = W.at(e, u, seil(e));
        c.s.by = -99;
        c.s.beam(p, q, .19, weiss, .12);
        seil(s) > 1.6 && c.s.beam(p, W.at(s, u, 0), .045, [.4, .43, .46], .08);
        let F = [[1, .55, .75], [.6, .8, 1], [.7, 1, .7], [1, .85, .5]][Math.floor((s - a) / 60) % 4];
        c.s.box(p[0], p[1] + .2, p[2], .16, .3, .16, 0, F, 1.7);
        c.g.bill(p[0], p[1] + .35, p[2], 2.2, F.map((v) => v * .7));
      }
  }
  /* Rot-weißer Funkturm aus Fachwerk */
  function funkturm(W, x, z) {
    let t = W.tr, H = 178, o = [.95, .26, .08], w = [.9, .86, .8];
    W.occupy(x, z, 30, 30, 0);
    W.park = [x, z];
    W.dyn.push({
      k: "turm", x, y: 0, z, h: .5,
      make(m, p) {
        m.by = -99;
        let br = (h) => 25 * Math.pow(1 - h / H, 1.75) + 1.1, n = 15, yy = (i) => H * .86 * (1 - Math.pow(1 - i / n, 1.25)), E = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
        for (let i = 0; i < n; i++) {
          let a = yy(i), b = yy(i + 1), r = br(a), q = br(b), F = Math.floor(i / 2) % 3 === 1 ? w : o, g = .55;
          for (let e = 0; e < 4; e++) {
            let [c, d] = E[e], [f, h] = E[(e + 1) % 4];
            m.beam([c * r, a - 2, d * r], [c * q, b, d * q], Math.max(.3, r * .055), F, g);
            m.beam([c * r, a, d * r], [f * q, b, h * q], .22, F, g);
            m.beam([f * r, a, h * r], [c * q, b, d * q], .22, F, g);
            m.beam([c * q, b, d * q], [f * q, b, h * q], .24, F, g);
          }
        }
        m.box(0, 68, 0, 9.5, 5, 9.5, 0, w, .3); m.box(0, 69.4, 0, 9.7, 1.6, 9.7, 0, [1, .85, .55], 1.3); m.box(0, 73, 0, 8, 2, 8, 0, o, .4);
        m.cyl(0, 122, 0, 3.6, 3.4, 10, w, .4); m.cyl(0, 123, 0, 3.7, 1.2, 10, [1, .85, .55], 1.3);
        m.cyl(0, H * .86, 0, .9, H * .14 + 12, 6, w, .5, -1, .15);
        p.bill(0, 40, 0, 95, [.3, .11, .035]); p.bill(0, 71, 0, 34, [.42, .26, .12]); p.bill(0, 124, 0, 16, [.4, .24, .1]); p.bill(0, H + 12, 0, 5, [1, .12, .08], .5);
        m.box(0, -3, 0, 17, 13, 13, 0, [.2, .2, .22], .05); m.box(0, 3, 0, 17.1, 1.6, 13.1, 0, [1, .86, .6], .9);
      },
    });
  }
  /* Schilder auf Japanisch (erfundene Läden) und grüne Autobahntafeln */
  var TOKIO_SCHILDER = {
    quer: ["ラーメン 夜番", "ホテル 星", "深夜市場", "東京駅　八重洲口", "タイヤ館", "カラオケ", "映画館", "質屋", "かき氷", "ダンス", "くすり", "整備工場", "魚と酒", "酒場 天頂", "コインランドリー", "ゲームセンター"],
    hoch: ["居酒屋", "ホテル", "クラブ", "スープ", "お茶", "映画", "喫茶", "ディスコ", "焼肉", "二四時間", "駐車場", "寿司", "ラーメン", "銭湯", "電気街", "カレー"],
    tafel: [["銀座", "Ginza"], ["江戸橋", "Edobashi"], ["芝公園", "Shibakoen"], ["湾岸線", "Wangan"]],
  };
  /* acht Werbefilme für die großen Leinwände, je 512 x 192 */
  function leinwaende(e, n, r, a) {
    let W = 512, H = 192, bild = [
      (c) => { c.fillStyle = "#b01020"; c.fillRect(0, 0, W, H); c.fillStyle = "#f6e6c8"; c.beginPath(); c.ellipse(370, 96, 112, 30, 0, 0, 7); c.fill(); c.fillStyle = "#c8641c"; c.beginPath(); c.ellipse(370, 96, 98, 22, 0, 0, 7); c.fill(); c.strokeStyle = "#ffe09a"; c.lineWidth = 4; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(290 + i * 18, 90); c.quadraticCurveTo(300 + i * 18, 112, 312 + i * 16, 92); c.stroke(); } c.fillStyle = "#fff"; c.beginPath(); c.ellipse(340, 90, 17, 10, 0, 0, 7); c.fill(); c.fillStyle = "#ffb01c"; c.beginPath(); c.arc(340, 90, 6, 0, 7); c.fill(); c.fillStyle = "#101010"; c.beginPath(); c.moveTo(258, 96); c.quadraticCurveTo(290, 180, 370, 182); c.quadraticCurveTo(450, 180, 482, 96); c.quadraticCurveTo(370, 146, 258, 96); c.fill(); c.strokeStyle = "rgba(255,255,255,.5)"; c.lineWidth = 7; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(330 + i * 40, 56); c.bezierCurveTo(310 + i * 40, 38, 350 + i * 40, 28, 332 + i * 40, 6); c.stroke(); } t(c, "熱々", 26, 74, 84, "#fff"); t(c, "ラーメン夜番", 26, 140, 42, "#ffe09a"); },
      (c) => { g(c, "#0a5ad8", "#7ae0ff"); c.fillStyle = "rgba(255,255,255,.75)"; for (let i = 0; i < 40; i++) { c.beginPath(); c.arc(280 + ((i * 53) % 220), (i * 37) % 192, 2 + (i % 5) * 1.8, 0, 7); c.fill(); } c.save(); c.translate(400, 100); c.rotate(.2); c.fillStyle = "#eaf8ff"; c.beginPath(); c.roundRect(-34, -62, 68, 140, 16); c.fill(); c.fillRect(-15, -88, 30, 30); c.fillStyle = "#ff3a5a"; c.fillRect(-17, -98, 34, 14); c.fillRect(-34, -20, 68, 52); t(c, "冷", -21, 6, 42, "#fff"); c.restore(); t(c, "キンキン", 26, 74, 66, "#fff"); t(c, "ソーダ 夜だけ", 26, 138, 40, "#06306a"); },
      (c) => { g(c, "#12081e", "#5a1450"); for (let i = 0; i < 26; i++) { c.fillStyle = i % 3 ? "rgba(255,80,160,.5)" : "rgba(90,220,255,.6)"; c.fillRect((i * 71) % 512, 20 + ((i * 29) % 150), 60 + ((i * 17) % 90), 3); } c.fillStyle = "#e8eef2"; c.beginPath(); c.moveTo(176, 132); c.lineTo(190, 104); c.quadraticCurveTo(230, 92, 262, 90); c.quadraticCurveTo(300, 58, 352, 58); c.quadraticCurveTo(400, 60, 424, 88); c.quadraticCurveTo(470, 94, 480, 112); c.lineTo(478, 134); c.closePath(); c.fill(); c.fillStyle = "#12081e"; c.beginPath(); c.moveTo(276, 88); c.quadraticCurveTo(306, 66, 350, 66); c.quadraticCurveTo(388, 68, 408, 88); c.closePath(); c.fill(); for (let x of [232, 430]) { c.fillStyle = "#0a0a0c"; c.beginPath(); c.arc(x, 132, 25, 0, 7); c.fill(); c.fillStyle = "#c8d0d4"; c.beginPath(); c.arc(x, 132, 14, 0, 7); c.fill(); } t(c, "湾岸最速", 20, 52, 54, "#fff"); t(c, "午前二時", 20, 176, 28, "#5ae0ff"); },
      (c) => { g(c, "#1a0a3a", "#ff3a8a"); for (let i = 0; i < 32; i++) { let h = 20 + 130 * Math.abs(Math.sin(i * .7) * Math.cos(i * .23)); c.fillStyle = `hsl(${180 + i * 5},95%,62%)`; c.fillRect(i * 16, 192 - h, 11, h); } c.fillStyle = "#0a0418"; c.beginPath(); c.arc(392, 66, 25, 0, 7); c.fill(); c.beginPath(); c.moveTo(352, 192); c.quadraticCurveTo(350, 96, 392, 94); c.quadraticCurveTo(436, 96, 434, 192); c.fill(); c.lineWidth = 15; c.strokeStyle = "#0a0418"; c.beginPath(); c.moveTo(364, 116); c.lineTo(326, 72); c.lineTo(344, 28); c.moveTo(422, 116); c.lineTo(446, 96); c.lineTo(414, 80); c.stroke(); t(c, "生放送", 24, 66, 62, "#fff"); t(c, "ライブ 毎晩", 24, 114, 34, "#ffe04a"); },
      (c) => { g(c, "#050a20", "#142a5a"); for (let [x, y, q, k] of [[110, 70, 58, 340], [250, 110, 42, 45], [392, 76, 66, 190], [470, 130, 34, 280]]) for (let i = 0; i < 26; i++) { let w = i * .2417; c.strokeStyle = `hsl(${k + i * 2},100%,68%)`; c.lineWidth = 3; c.beginPath(); c.moveTo(x + Math.cos(w) * q * .3, y + Math.sin(w) * q * .3); c.lineTo(x + Math.cos(w) * q, y + Math.sin(w) * q); c.stroke(); c.fillStyle = "#fff"; c.beginPath(); c.arc(x + Math.cos(w) * q, y + Math.sin(w) * q, 2.6, 0, 7); c.fill(); } t(c, "隅田川花火", 120, 166, 46, "#fff"); },
      (c) => { g(c, "#ff7a3a", "#ffd88a"); c.fillStyle = "#fff4d8"; c.beginPath(); c.arc(360, 74, 42, 0, 7); c.fill(); c.fillStyle = "#3a4a8a"; c.beginPath(); c.moveTo(150, 192); c.quadraticCurveTo(270, 130, 330, 58); c.lineTo(372, 58); c.quadraticCurveTo(430, 130, 512, 176); c.lineTo(512, 192); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.moveTo(330, 58); c.lineTo(372, 58); c.lineTo(396, 90); c.lineTo(376, 82); c.lineTo(358, 98); c.lineTo(338, 82); c.lineTo(308, 92); c.fill(); c.fillStyle = "#16306a"; c.fillRect(0, 168, 512, 24); t(c, "旅に出よう", 22, 72, 50, "#7a1c10"); t(c, "週末 温泉", 22, 122, 34, "#fff"); },
      (c) => { c.fillStyle = "#08080e"; c.fillRect(0, 0, W, H); let P = ["..x.....x..", "...x...x...", "..xxxxxxx..", ".xx.xxx.xx.", "xxxxxxxxxxx", "x.xxxxxxx.x", "x.x.....x.x", "...xx.xx..."]; for (let k = 0; k < 3; k++) P.forEach((z, y) => [...z].forEach((q, x) => { if (q === "x") { c.fillStyle = ["#7aff5a", "#ff5ad0", "#5ae0ff"][k]; c.fillRect(250 + k * 88 + x * 7, 34 + (k & 1) * 26 + y * 7, 6.4, 6.4); } })); c.fillStyle = "#ffe04a"; for (let i = 0; i < 9; i++) c.fillRect(256 + i * 28, 160, 10, 10); t(c, "ゲーセン", 22, 78, 56, "#ffe04a"); t(c, "二四時間", 22, 138, 40, "#ff5ad0"); },
      (c) => { g(c, "#f4d8e4", "#d86a9a"); c.fillStyle = "#fff"; c.beginPath(); c.ellipse(370, 100, 96, 46, 0, 0, 7); c.fill(); c.fillStyle = "#3a8ac8"; c.beginPath(); c.arc(370, 100, 43, 0, 7); c.fill(); c.fillStyle = "#0a1a2a"; c.beginPath(); c.arc(370, 100, 21, 0, 7); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(386, 84, 9, 0, 7); c.fill(); c.strokeStyle = "#1a0a14"; c.lineWidth = 9; c.beginPath(); c.moveTo(270, 104); c.quadraticCurveTo(370, 20, 472, 96); c.stroke(); for (let i = 0; i < 9; i++) { c.lineWidth = 5; c.beginPath(); c.moveTo(290 + i * 21, 82 - 26 * Math.sin((i / 8) * 3.14)); c.lineTo(278 + i * 24, 58 - 32 * Math.sin((i / 8) * 3.14)); c.stroke(); } t(c, "瞳", 40, 104, 104, "#7a1040"); t(c, "コンタクト", 26, 164, 38, "#fff"); },
    ],
      t = (c, x, X, Y, q, f) => { c.font = `800 ${q}px ${SCHRIFT}`; c.textAlign = "left"; c.textBaseline = "middle"; c.fillStyle = f; c.fillText(x, X, Y); }, g = (c, A, B) => { let G = c.createLinearGradient(0, 0, W * .6, H); G.addColorStop(0, A); G.addColorStop(1, B); c.fillStyle = G; c.fillRect(0, 0, W, H); };
    bild.forEach((f, i) => { let x = (i % 4) * W, y = 1664 + Math.floor(i / 4) * H; e.save(); e.beginPath(); e.rect(x, y, W, H); e.clip(); e.translate(x, y); e.shadowBlur = 0; f(e); e.restore(); n.push([x, y, W, H]); r.push([[.8, .3, .2], [.2, .5, .9], [.6, .2, .5], [.8, .3, .6], [.2, .3, .7], [.9, .6, .3], [.4, .6, .4], [.8, .5, .6]][i]); });
  }
