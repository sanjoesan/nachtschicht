  // Motoren aus Fahrzeugaufnahmen. Die Stützstellen sind geschätzte
  // Wiedergabebereiche, keine Messwerte aus dem Steuergerät.
  var MOTOR = {
  "spurt": {
    "red": 6700.0,
    "idle": 860.0,
    "tu": 0.5,
    "bau": "1,8-Liter-Vierzylinder mit Turbo",
    "bank": 15,
    "stufen": 3
  },
  "cibo": {
    "red": 7400.0,
    "idle": 780.0,
    "cam": 5600.0,
    "bau": "1,6-Liter-Vierzylinder, hochdrehend",
    "bank": 4,
    "stufen": 3
  },
  "lionet": {
    "red": 7000.0,
    "idle": 850.0,
    "bau": "2,0-Liter-Vierzylinder",
    "bank": 8,
    "stufen": 3
  },
  "nion": {
    "red": 6750.0,
    "idle": 850.0,
    "bau": "2,0-Liter-Vierzylinder, rau",
    "bank": 9,
    "stufen": 3
  },
  "motte": {
    "red": 7200.0,
    "idle": 850.0,
    "bau": "1,8-Liter-Vierzylinder, längs eingebaut",
    "bank": 4,
    "stufen": 3
  },
  "selene": {
    "red": 7900.0,
    "idle": 780.0,
    "cam": 6200.0,
    "bau": "1,8-Liter-Vierzylinder mit Nockenumschaltung",
    "bank": 14,
    "stufen": 4
  },
  "levant": {
    "red": 6500.0,
    "idle": 750.0,
    "bau": "2,0-Liter-Vierzylinder",
    "bank": 8,
    "stufen": 3
  },
  "zett": {
    "red": 6600.0,
    "idle": 820.0,
    "tu": 0.5,
    "bau": "1,8-Liter-Vierzylinder mit Turbo",
    "bank": 15,
    "stufen": 3
  },
  "tyrann": {
    "red": 6600.0,
    "idle": 720.0,
    "bau": "2,7-Liter-V6",
    "bank": 7,
    "stufen": 3
  },
  "vektor": {
    "red": 6300.0,
    "idle": 700.0,
    "bau": "2,5-Liter-Vierzylinder",
    "bank": 9,
    "stufen": 3
  },
  "raska": {
    "red": 8100.0,
    "idle": 780.0,
    "cam": 5900.0,
    "bau": "2,0-Liter-Vierzylinder mit Nockenumschaltung",
    "bank": 14,
    "stufen": 4
  },
  "kite": {
    "red": 6600.0,
    "idle": 750.0,
    "bau": "2,4-Liter-Vierzylinder, tief",
    "bank": 9,
    "stufen": 3
  },
  "tegra": {
    "red": 8500.0,
    "idle": 850.0,
    "cam": 5750.0,
    "bau": "1,8-Liter-Vierzylinder mit Nockenumschaltung",
    "bank": 14,
    "stufen": 4
  },
  "boxer": {
    "red": 6800.0,
    "idle": 760.0,
    "tu": 0.65,
    "bau": "2,5-Liter-Boxer mit Turbo",
    "bank": 11,
    "stufen": 4
  },
  "umbra": {
    "red": 7100.0,
    "idle": 780.0,
    "tu": 0.7,
    "bau": "2,0-Liter-Vierzylinder mit Turbo",
    "bank": 13,
    "stufen": 3
  },
  "sol": {
    "red": 9000.0,
    "idle": 850.0,
    "cam": 6000.0,
    "bau": "2,0-Liter-Vierzylinder bis 9000 Umdrehungen",
    "bank": 14,
    "stufen": 4
  },
  "kreisel": {
    "red": 8200.0,
    "idle": 820.0,
    "tu": 0.8,
    "bau": "Zweischeiben-Wankel mit zwei Turboladern",
    "bank": 1,
    "stufen": 3
  },
  "zephyr": {
    "red": 6800.0,
    "idle": 680.0,
    "bau": "3,5-Liter-V6",
    "bank": 7,
    "stufen": 3
  },
  "aeon": {
    "red": 7000.0,
    "idle": 700.0,
    "tu": 0.85,
    "bau": "3,0-Liter-Reihensechser mit zwei Turboladern",
    "bank": 10,
    "stufen": 3
  },
  "kuro": {
    "red": 8200.0,
    "idle": 950.0,
    "tu": 0.8,
    "bau": "2,6-Liter-Reihensechser mit zwei Turboladern",
    "bank": 5,
    "stufen": 4
  }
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
  function motorBau(c,id,st=0) {
    const E=MOTOR[id]||MOTOR.vektor;
    const an=(E.stufen===4 ? [.17,.39,.62,.91] : [.21,.51,.86]).map((v,j)=>({
      b:aufnahme(c,"e"+E.bank+"_"+j),rpm:E.red*v
    }));
    return {E,st,an};
  }
  function motorNachbar(c,id) {
    const {E,an}=motorBau(c,id);
    return {E,...an[an.length-2]};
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
