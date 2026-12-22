  /* Aufkleber: erfundene Marken mit eigenem Signet. [Name, Form, Farbe, Schriftfarbe, Zusatz] */
  var MARKEN = [
    ["Kolbenwerk", "zahnrad", "#e0322a", "#ffffff", "PISTONS"], ["OKTAN 102", "tropfen", "#0f7fd8", "#ffffff", "RACING FUEL"], ["Nachtschicht", "mond", "#15181c", "#ffb04a", "TOKYO"], ["Ladedruck", "schnecke", "#f5b81c", "#15181c", "TURBO"],
    ["Reifen Rolf", "reifen", "#15181c", "#ffd21f", "TYRES"], ["Schrauber", "schluessel", "#c8ced2", "#b01c22", "TOOLS"], ["Volldampf", "schraeg", "#ff5a1a", "#ffffff", "EXHAUST"], ["DREHZAHL", "tacho", "#101418", "#ff3a4a", "9000 RPM"],
    ["Asphaltliebe", "herz", "#ffffff", "#d8203a", "CREW"], ["Blechkultur", "raute", "#1c7a5a", "#ffffff", "BODYKITS"], ["Turbo Toni", "kreis", "#ffffff", "#1c46b8", "TUNING"], ["Werk 9", "neun", "#b01c22", "#ffffff", "GARAGE"],
    ["Kurvenklub", "pfeile", "#2a1c6a", "#ff7ad0", "DRIFT"], ["4 Takte", "vier", "#ffd21f", "#15181c", "MOTOR OIL"], ["Nullacht", "schild", "#24407a", "#ffffff", "BRAKES"], ["Sp\xE4tschicht", "schraeg", "#15181c", "#5ae0ff", "AUDIO"],
    ["夜番", "sonne", "#ffffff", "#c8142a", "YABAN RACING"], ["峠", "kreis", "#15181c", "#ffffff", "TOGE CLUB"], ["湾岸最速", "schraeg", "#c8142a", "#ffffff", "WANGAN"], ["雷神", "blitz", "#ffd21f", "#15181c", "IGNITION"],
    ["Hebel & Sohn", "raute", "#8a1c22", "#ffe0a0", "GEARBOX"], ["Nordlicht", "blitz", "#101a3a", "#7affc8", "XENON"], ["Gripfabrik", "reifen", "#ff3a2f", "#ffffff", "SEMI SLICKS"], ["Eisvogel", "tropfen", "#38d8ff", "#0a2a3a", "NITROUS"],
    ["Schwarzarbeit", "zahnrad", "#101214", "#d9dee2", "CARBON"], ["Klemmbrett", "schild", "#e8e8e4", "#15181c", "SUSPENSION"], ["Rauchzeichen", "herz", "#6a6f74", "#ffffff", "BURNOUT"], ["Hundert Oktan", "tacho", "#1f8f3f", "#ffffff", "FUEL CO."],
    ["東雲", "track", "#121925", "#58e5ff", "SHINONOME  •  CIRCUIT"],
    ["環状", "track", "#f2ebd5", "#c52a28", "C1  /  TOKYO LOOP"],
    ["湾岸線", "track", "#13224c", "#faf1ce", "BAYSHORE  ROUTE"],
    ["横浜", "track", "#5a1555", "#ffc947", "YOKOHAMA  GARAGE"],
    ["辰巳", "track", "#111822", "#ff603e", "TATSUMI  •  PA"],
    ["首都高", "track", "#056752", "#ffffff", "METROPOLITAN"],
  ];
  var SCHRIFT = '"Saira Condensed","Noto Sans CJK JP","Hiragino Sans","Yu Gothic",sans-serif';
  /* zeichnet eine Marke mittig in ein Feld der Breite b (Einheit Pixel des Kontexts) */
  function marke(E, i, b, f) {
    let [n, form, A, B, z] = MARKEN[i % MARKEN.length], h = b * .3, s = h * .84, x = -b / 2 + h * .56, k = (P) => { E.beginPath(); P.forEach((q, j) => (j ? E.lineTo(q[0], q[1]) : E.moveTo(q[0], q[1]))); E.closePath(); E.fill(); }, o = (X, Y, R) => { E.beginPath(); E.arc(X, Y, R, 0, 7); E.fill(); };
    if (f && f !== "#ffffff") B = f;
    E.save(); E.lineJoin = "round";
    if (form==="track") {
      E.scale(b/400,b/400);
      E.transform(1,0,-.12,1,0,0);
      E.fillStyle=A; E.fillRect(-191,-54,382,108);
      E.strokeStyle=B; E.lineWidth=3; E.strokeRect(-186,-49,372,98);
      E.fillStyle=B; E.textAlign="center"; E.textBaseline="middle";
      E.font="italic 900 78px "+SCHRIFT;
      E.fillText(["06","C1","B","K1","09","01"][i-28],-121,4,102);
      E.fillRect(-59,-39,3,78);
      E.font="900 59px "+SCHRIFT; E.fillText(n,61,-12,206);
      E.font="800 17px "+SCHRIFT; E.fillText(z,61,31,208);
      E.restore(); return;
    }
    E.fillStyle = "rgba(255,255,255,.92)"; k([[-b / 2 - h * .06, h / 2 + h * .07], [-b / 2 + h * .14, -h / 2 - h * .07], [b / 2 + h * .06, -h / 2 - h * .07], [b / 2 - h * .14, h / 2 + h * .07]]);
    E.fillStyle = A; k([[-b / 2, h / 2], [-b / 2 + h * .18, -h / 2], [b / 2, -h / 2], [b / 2 - h * .18, h / 2]]);
    E.fillStyle = B; let R = s * .42;
    if (form === "zahnrad") { for (let j = 0; j < 9; j++) { E.save(); E.translate(x, 0); E.rotate(j * .698); E.fillRect(-R * .16, -R * 1.12, R * .32, R * .5); E.restore(); } o(x, 0, R * .84); E.fillStyle = A; o(x, 0, R * .4); }
    else if (form === "tropfen") { E.beginPath(); E.moveTo(x, -R * 1.15); E.bezierCurveTo(x + R * 1.5, R * .3, x + R * .6, R * 1.1, x, R * 1.1); E.bezierCurveTo(x - R * .6, R * 1.1, x - R * 1.5, R * .3, x, -R * 1.15); E.fill(); }
    else if (form === "mond") { o(x, 0, R); E.fillStyle = A; o(x + R * .42, -R * .18, R * .84); }
    else if (form === "schnecke") { E.lineWidth = R * .3; E.strokeStyle = B; E.beginPath(); for (let t = 0; t < 11; t += .2) { let q = R * (.12 + t * .085); E.lineTo(x + Math.cos(t) * q, Math.sin(t) * q); } E.lineTo(x + R * 1.2, R * -.9); E.stroke(); }
    else if (form === "reifen") { o(x, 0, R * 1.05); E.fillStyle = A; o(x, 0, R * .68); E.fillStyle = B; for (let j = 0; j < 5; j++) { E.save(); E.translate(x, 0); E.rotate(j * 1.257); E.fillRect(-R * .1, 0, R * .2, R * .7); E.restore(); } }
    else if (form === "schluessel") { E.save(); E.translate(x, 0); E.rotate(-.7); E.fillRect(-R * .17, -R * .8, R * .34, R * 1.7); o(0, -R * .8, R * .46); E.fillStyle = A; E.fillRect(-R * .17, -R * 1.4, R * .34, R * .66); E.restore(); }
    else if (form === "tacho") { E.lineWidth = R * .26; E.strokeStyle = B; E.beginPath(); E.arc(x, R * .2, R * .9, Math.PI, 0); E.stroke(); k([[x - R * .1, R * .26], [x + R * .6, -R * .5], [x + R * .12, R * .36]]); }
    else if (form === "herz") { E.beginPath(); E.moveTo(x, R); E.bezierCurveTo(x - R * 1.9, -R * .3, x - R * .7, -R * 1.35, x, -R * .45); E.bezierCurveTo(x + R * .7, -R * 1.35, x + R * 1.9, -R * .3, x, R); E.fill(); }
    else if (form === "raute") { k([[x, -R * 1.1], [x + R, 0], [x, R * 1.1], [x - R, 0]]); E.fillStyle = A; k([[x, -R * .5], [x + R * .45, 0], [x, R * .5], [x - R * .45, 0]]); }
    else if (form === "pfeile") for (let j = 0; j < 3; j++) k([[x - R + j * R * .62, -R], [x - R * .6 + j * R * .62, -R], [x + j * R * .62, 0], [x - R * .6 + j * R * .62, R], [x - R + j * R * .62, R], [x - R * .4 + j * R * .62, 0]]);
    else if (form === "blitz") k([[x + R * .3, -R * 1.15], [x - R * .7, R * .2], [x - R * .05, R * .2], [x - R * .35, R * 1.15], [x + R * .75, -R * .3], [x + R * .1, -R * .3]]);
    else if (form === "sonne") { for (let j = 0; j < 12; j++) { let w = j * .5236; k([[x, 0], [x + Math.cos(w - .11) * R * 1.3, Math.sin(w - .11) * R * 1.3], [x + Math.cos(w + .11) * R * 1.3, Math.sin(w + .11) * R * 1.3]]); } o(x, 0, R * .6); }
    else if (form === "schild") { k([[x - R * .85, -R], [x + R * .85, -R], [x + R * .85, R * .15], [x, R * 1.15], [x - R * .85, R * .15]]); E.fillStyle = A; E.fillRect(x - R * .6, -R * .3, R * 1.2, R * .26); }
    else if (form === "schraeg") for (let j = 0; j < 3; j++) k([[x - R + j * R * .7, R], [x - R * .3 + j * R * .7, -R], [x + R * .1 + j * R * .7, -R], [x - R * .6 + j * R * .7, R]]);
    else { o(x, 0, R * 1.02); E.fillStyle = A; E.font = `800 ${R * 1.5}px ${SCHRIFT}`; E.textAlign = "center"; E.textBaseline = "middle"; E.fillText(form === "neun" ? "9" : form === "vier" ? "4" : n[0], x, R * .08); }
    E.fillStyle = B; E.textAlign = "center"; E.textBaseline = "middle"; let m = h * .5 + b * .015;
    E.font = `italic 800 ${h * .62}px ${SCHRIFT}`; E.fillText(n, m, -h * .12, b - h * 1.45);
    E.font = `700 ${h * .23}px ${SCHRIFT}`; E.fillText(z.split("").join("\u200A"), m, h * .32, b - h * 1.7);
    E.restore();
  }
  var markenBilder = {};
  function markenBild(i) {
    if (markenBilder[i]) return markenBilder[i];
    let c = document.createElement("canvas"); c.width = 440; c.height = 152;
    let E = c.getContext("2d"); E.scale(2,2); E.translate(110, 38); marke(E, i, 200);
    return (markenBilder[i] = c.toDataURL());
  }
