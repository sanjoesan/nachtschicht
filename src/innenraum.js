  /* ------------------------------------------------------------------
     Innenräume als 3D-Modell. Maße kommen aus dem Bauplan der Karosserie, dadurch
     sitzen A-Säulen, Dach, Türen und Haube dort, wo sie außen auch sind.
     Alles ohne Markenzeichen. x ab Mitte (+ = links), y ab Boden, z nach vorn.

     hell  Farbe der Beleuchtung     weiss  helle Zifferblätter
     uhr   Instrumente [Art, x, y, Radius]; x zählt von der Lenksäule zur Wagenmitte
     hutze Form der Haube über den Instrumenten [halbe Breite, Höhe, Härte]
     lenk  [Speichen, Nabe, Metallspeichen, zweite Farbe]   dues  Luftdüsen Mitte
     turm  Mittelteil [Breite, Neigung zum Fahrer, Aufbau]   pod  Zusatzinstrumente oben
     f     Farben: Oberteil, Unterteil, Türeinsatz, Blende, Dachhimmel
     ------------------------------------------------------------------ */
  var KOCKPIT = {
    spurt: { hell: "#86a4ff", uhr: [["t",-.085,0,.052],["v",.085,0,.052],["w",-.022,.034,.017],["f",.022,.034,.017]], hutze: [.17,.075,2.6], lenk: [4,"schild",0], dues: "doppel", turm: [.19,0,["tasten","radio","radio2"]], f: ["#1d2026","#5b5d5c","#66655f","#24272c","#8b8a84"], knauf: "kugel" },
    cibo: { hell: "#ffb56b", uhr: [["t",-.095,0,.045],["v",.0,.004,.05],["f",.078,.012,.024],["w",.078,-.026,.018]], hutze: [.165,.05,3.4], lenk: [4,"schild",0], dues: "flach", turm: [.2,.1,["schieber","radio"]], f: ["#26282b","#33363a","#3c3e41","#2c2f33","#85827c"], knauf: "kugel" },
    lionet: { hell: "#ff9a4a", uhr: [["f",-.115,-.008,.024],["t",-.062,.004,.04],["v",.026,.006,.05],["w",.108,-.004,.028]], hutze: [.165,.07,2.3], lenk: [3,"breit",0], dues: "oval", turm: [.18,.12,["radio","klima"],"#7c8288"], pod: "uhr", f: ["#25272a","#2b2d30","#8f9c3c","#7c8288","#9a978f"], knauf: "kugelm" },
    nion: { hell: "#86e8cf", weiss: 1, uhr: [["t",-.1,-.004,.042],["v",0,.004,.052],["f",.09,.014,.024],["w",.09,-.028,.022]], hutze: [.17,.075,2.2], lenk: [4,"rund",0], dues: "rund", turm: [.2,0,["radio","regler"]], f: ["#34383b","#6a6a66","#74726b","#42474a","#9b978e"], knauf: "birne" },
    motte: { hell: "#a6e39a", uhr: [["o",0,.026,.022],["t",-.065,0,.045],["v",.065,0,.045],["f",-.135,-.012,.021],["w",.135,-.012,.021]], hutze: [.18,.07,2.1], lenk: [3,"rund",0], dues: "kugel", turm: [.17,0,["schieber","radio"]], f: ["#17181a","#1c1d1f","#202224","#1a1b1d","#2a2b2d"], knauf: "kugel" },
    selene: { hell: "#ff8f35", uhr: [["t",0,.004,.056],["v",.098,-.006,.044],["f",-.098,-.006,.04]], hutze: [.17,.08,2.1], lenk: [3,"rund",1], dues: "hoch", turm: [.2,.06,["radio","klima","regler"],"#9aa0a6"], f: ["#24262a","#3b3e43","#4a4d52","#9aa0a6","#8c8b88"], knauf: "kugelm" },
    levant: { hell: "#f2f4dc", uhr: [["t",0,.004,.054],["v",.1,-.004,.046],["f",-.092,.014,.024],["w",-.092,-.028,.022]], hutze: [.175,.06,2.8], lenk: [3,"rund",0], dues: "doppel", turm: [.21,0,["radio","regler"],"#3a4148"], f: ["#23262a","#2a2d31","#26405f","#3f464d","#77777a"], knauf: "kugel" },
    zett: { hell: "#ff5a48", uhr: [["t",-.085,0,.052],["v",.085,0,.052],["w",-.02,.03,.018],["f",.02,.03,.018]], ring: 1, hutze: [.17,.07,2.6], lenk: [3,"rund",0], dues: "doppel", turm: [.21,.05,["glanz","radio2","klima"]], f: ["#1b1d21","#24262b","#2d2f34","#16171a","#8d8b86"], knauf: "kugelm" },
    tyrann: { hell: "#8cc4ff", uhr: [["t",-.075,0,.052],["v",.075,0,.052]], hutze: [.165,.075,2.2], lenk: [4,"rund",0], dues: "rund", turm: [.19,.04,["radio","uhren","regler"],"#6d747b"], f: ["#1f2124","#26282c","#2b4f8c","#6d747b","#7e7d7b"], knauf: "alu" },
    vektor: { hell: "#ffa04f", uhr: [["t",-.082,0,.048],["v",.055,.002,.052],["f",.13,.012,.021],["w",-.147,.012,.021]], hutze: [.175,.06,2.8], lenk: [4,"schild",0], dues: "doppel", turm: [.2,0,["radio","regler"],"#5a5f64"], f: ["#303337","#6b675e","#756f64","#5a5f64","#a09a8e"], knauf: "birne" },
    raska: { hell: "#ff6a45", weiss: 1, uhr: [["t",-.056,.006,.048],["v",.056,.006,.048],["w",-.136,-.018,.027],["f",.136,-.018,.027]], ring: 1, hutze: [.185,.075,2.3], lenk: [3,"breit",0], dues: "rundband", turm: [.25,0,["knopfband","radio2"],"#a3a49f"], f: ["#1c1d20","#222427","#26282b","#a3a49f","#8a8985"], knauf: "alu" },
    kite: { hell: "#c0ead8", uhr: [["t",-.07,0,.05],["v",.07,0,.05],["w",-.15,.006,.021],["f",.15,.006,.021]], hutze: [.18,.055,3.2], lenk: [3,"breit",0], dues: "flach", turm: [.2,.08,["schieber","radio"]], f: ["#24272b","#2b2e33","#353a42","#2a2d31","#6d6d6c"], knauf: "kugel" },
    tegra: { hell: "#ffc257", uhr: [["t",-.045,.002,.05],["v",.07,.002,.05],["f",.143,.012,.022],["w",-.128,.004,.024]], hutze: [.175,.06,2.8], lenk: [3,"rund",0,"#b3222a"], dues: "flach", turm: [.2,.05,["radio","schieber"],"#22262b"], f: ["#17191b","#1d1f22","#7d1c22","#33373c","#77767a"], knauf: "alu" },
    boxer: { hell: "#ff4a38", uhr: [["v",0,.004,.056],["t",-.103,-.006,.044],["f",.095,.012,.024],["w",.095,-.03,.02]], hutze: [.175,.07,2.4], lenk: [3,"rund",0], dues: "doppel", turm: [.2,0,["radio","regler"],"#7b8086"], f: ["#212326","#2a2c30","#233a78","#7b8086","#83827f"], knauf: "kugel" },
    umbra: { hell: "#ffa040", uhr: [["t",-.075,0,.05],["v",.055,0,.05],["f",.135,.014,.021],["w",.135,-.026,.021]], hutze: [.18,.075,2], lenk: [4,"rund",0], dues: "oval", turm: [.21,.2,["radio","regler"]], pod: "drei", f: ["#24222a","#2b2932","#37343f","#2c2a31","#77747a"], knauf: "kugel" },
    sol: { hell: "#ffab35", uhr: [["bogen",0,-.02,.13]], hutze: [.185,.075,2.2], lenk: [3,"rund",0], dues: "aussen", turm: [.2,0,["klappe"],"#a7abb0"], taster: 1, f: ["#1a1b1e","#1f2023","#26282c","#a7abb0","#242528"], knauf: "alu" },
    kreisel: { hell: "#ffd9a0", uhr: [["t",.01,.004,.056],["v",-.1,0,.046],["w",.098,.024,.021],["f",.1,-.022,.019],["o",.142,.0,.021]], hutze: [.19,.09,1.9], lenk: [4,"rund",0], dues: "kugel", turm: [.19,.24,["regler","radio"]], f: ["#1b1c1e","#202124","#232427","#1e1f22","#5f5f60"], knauf: "birne" },
    zephyr: { hell: "#ff9a35", uhr: [["t",0,.008,.056],["v",.108,-.004,.045],["f",-.108,-.004,.045]], hutze: [.175,.075,2], schale: 1, lenk: [3,"rund",1], dues: "flach", turm: [.2,0,["klappefach","radio","regler"],"#54585e"], pod: "drei", f: ["#1c1d20","#222327","#b4561c","#54585e","#7f7d7a"], knauf: "kugelm" },
    aeon: { hell: "#d8f0dc", uhr: [["t",.005,.012,.054],["v",.112,.004,.045],["f",-.108,.004,.045],["o",.182,.012,.022]], hutze: [.225,.09,2], lenk: [3,"rund",0], dues: "wrap", turm: [.22,.3,["regler","radio","fach"]], f: ["#1e2022","#3c3e40","#2a2c2e","#3f4143","#77767a"], knauf: "kugel" },
    kuro: { hell: "#ffc88a", uhr: [["v",-.055,.004,.05],["t",.062,.004,.054],["w",-.138,-.004,.023],["f",.142,-.004,.023]], hutze: [.18,.065,2.7], lenk: [3,"rund",0,"#a4a6a8"], dues: "doppel", turm: [.2,.03,["radio","regler"],"#7e848a"], pod: "schirm", f: ["#202225","#282b2f","#5a6066","#7e848a","#7c7b79"], knauf: "alu" },
  };

  var KOCKPITAUGE = (id) => { let b = ze[id].b, f = b.H < 1.33; return [cockpitSeite(id) * 0.343, b.H - (f ? 0.225 : 0.27), b.bau.zw - 1.2]; };

  var IV = `
attribute vec3 aA;uniform mat4 uInv;varying vec3 vA,vN,vP,vO;varying vec3 vV;
void main(){vA=aA;vec4 w=modelMatrix*vec4(position,1.);vO=(uInv*w).xyz;vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    IF = `
precision highp float;
uniform sampler2D uEnv,uBild,uZif;uniform vec4 uF[16];uniform vec3 uAmb,uSky,uLampC,uHell,uFw,uGl3;uniform vec4 uLamp;uniform float uRpm,uGar;
varying vec3 vA,vN,vP,vO,vV;
vec3 env(vec3 r,float b){vec2 u=vec2(atan(r.x,r.z)*.15915+.5,asin(clamp(r.y,-1.,1.))*.31831+.5);return textureLod(uEnv,u,b).rgb;}
void main(){
 vec3 V=normalize(vV),N=normalize(vN);if(dot(N,V)<0.)N=-N;int k=int(vA.x+.5);
 vec4 f=uF[k];vec3 b=f.rgb,e=vec3(0.);float gl=f.a,ao=vA.z;
 if(k==8||k==11){ao=1.;vec2 q=vA.yz;if(k==11){b=texture2D(uZif,q).rgb;e=b;b*=.2;}else{b=texture2D(uBild,q).rgb;float s=smoothstep(.16,.5,max(b.r,max(b.g,b.b)));e=b*s*.85;if(q.y>.625&&uRpm>=0.){vec2 c=(q-vec2(.5,.78))*vec2(1.,.375/.42);float an=1.-atan(c.y,c.x)/3.14159;float r=length(c*vec2(1.,2.5));if(r>.29&&r<.40&&c.y>0.)e*=an<uRpm?1.6:.12;}}}
 float al=dot(vP.xz-uLamp.xy,uFw.xz)+uLamp.z,pool=.25+.75*exp(-pow((fract(al/32.)-.5)*32./8.,2.));
 float auf=smoothstep(-.5,.3,vO.y-uGl3.y),hemi=.5+.5*N.y;
 vec3 d=mix(uAmb,uSky,hemi)*(.5+.5*auf)+uLampC*pool*max(0.,N.y*.7+.3)*(.25+.55*auf);
 d+=uSky*.35*max(0.,dot(N,normalize(vec3(.4,.6,-.65))));
 float g=length((vO-uGl3)*vec3(1.,1.,.9));d+=uHell*.10*exp(-g*g*16.);
 vec3 R=reflect(-V,N);float fr=pow(1.-clamp(dot(N,V),0.,1.),4.);
 vec3 c=b*d*ao*2.8+env(R,k==9||k==6||k==13?1.5:4.5)*(k==6||k==13?b*.9:vec3(.03+.4*fr))*gl*ao*(.3+.7*auf);
 if(k==9)c+=uLampC*pool*.05*b;
 if(k==0||k==1||k==4||k==12){vec2 q=vO.xz*420.+vO.y*300.;c*=.96+.08*fract(sin(dot(floor(q),vec2(12.9,78.2)))*43758.5);}
 gl_FragColor=vec4(c+e,1.);}`;

  var farbe3 = (h) => { let c = new ne(); c.set(h); return [c.r, c.g, c.b]; };
  function innenraumBauen(id, look) {
    let K = KOCKPIT[id], b = ze[id].b, B = b.bau, n = Kg(b, look), s = cockpitSeite(id), dx = s * 0.35, u = new ih(), L = new ih(), motor = MOTOR[id] || { red: 7000 };
    let Zw = B.zw, Y = Math.min(b.hc, B.b[2]) - 0.035, zE = Zw - (b.H < 1.33 ? 0.5 : 0.53), auge = KOCKPITAUGE(id), hb = (z) => n.hwS(z, n.S(z) - 0.08) - 0.085, X = (d) => dx - s * d;
    /* ---- Bausteine */
    let kissen = (Q, c, r, e1, e2, mat, dreh = 0, N = 8, kipp = 0) => {      // Superellipsoid
        let q = (v, k) => Math.sign(v) * Math.abs(v) ** k, cd = Math.cos(dreh), sd = Math.sin(dreh), ck = Math.cos(kipp), sk = Math.sin(kipp);
        Q.grid(N + 1, 2 * N + 1, (i, j) => { let a = (i / N - 0.5) * Math.PI, w = (j / (2 * N)) * 2 * Math.PI, x = r[0] * q(Math.cos(a), e1) * q(Math.cos(w), e2), y = r[1] * q(Math.sin(a), e1), z = r[2] * q(Math.cos(a), e1) * q(Math.sin(w), e2), y2 = y * ck - z * sk, z2 = y * sk + z * ck; return [c[0] + x * cd + z2 * sd, c[1] + y2, c[2] - x * sd + z2 * cd, -1, 1]; }, mat, !1);
      },
      zyl = (Q, c, r, h, mat, dir = [0, 0, -1], N = 16, kappe = mat, r2 = r) => { // Zylinder entlang dir, Deckel vorn
        let l = Math.hypot(...dir), d = dir.map((v) => v / l), a = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], p = [a[1] * d[2] - a[2] * d[1], a[2] * d[0] - a[0] * d[2], a[0] * d[1] - a[1] * d[0]], lp = Math.hypot(...p); p = p.map((v) => v / lp);
        let q = [d[1] * p[2] - d[2] * p[1], d[2] * p[0] - d[0] * p[2], d[0] * p[1] - d[1] * p[0]], P = (w, R, t) => [0, 1, 2].map((k) => c[k] + (p[k] * Math.cos(w) + q[k] * Math.sin(w)) * R + d[k] * t);
        Q.grid(N + 1, 2, (i, j) => { let w = (i / N) * 6.28318; return [...P(w, j ? r2 : r, j * h), -1, j ? 1 : 0.6]; }, mat);
        kappe != null && Q.grid(N + 1, 2, (i, j) => { let w = (i / N) * 6.28318; return [...P(w, j * r2, h), -1, 1]; }, kappe);
      },
      ringF = (Q, c, R, r, mat, kipp = 0, N = 28, M = 7, von = 0, bis = 1) => { let ck = Math.cos(kipp), sk = Math.sin(kipp); Q.grid(N + 1, M + 1, (i, j) => { let w = (von + (bis - von) * (i / N)) * 6.28318, v = (j / M) * 6.28318, k = R + r * Math.cos(v), x = Math.cos(w) * k, y = Math.sin(w) * k, z = r * Math.sin(v); return [c[0] + x, c[1] + y * ck - z * sk, c[2] + y * sk + z * ck, -1, 1]; }, mat); },
      platte = (Q, c, w, h, kipp, dreh, R, mat = 8) => {                       // Bildfläche, zum Fahrer gerichtet
        let ck = Math.cos(kipp), sk = Math.sin(kipp), cd = Math.cos(dreh), sd = Math.sin(dreh), P = (x, y) => { let z = y * sk; return [c[0] + x * cd + z * sd, c[1] + y * ck, c[2] - x * sd + z * cd]; }, [u0, v0, u1, v1] = R;
        let e = [[w / 2, -h / 2, u0, v0], [-w / 2, -h / 2, u1, v0], [-w / 2, h / 2, u1, v1], [w / 2, h / 2, u0, v1]], T = e.map((q) => P(q[0], q[1])), no = [-sd * ck, sk, -cd * ck].map((v, i) => v);
        for (let [i, j, k] of [[0, 1, 2], [0, 2, 3]]) Q.tri(T[i], T[j], T[k], mat, [e[i][2], e[j][2], e[k][2]], [e[i][3], e[j][3], e[k][3]], 0, [no, no, no]);
      },
      kasten = (Q, c, w, h, d, mat, dreh = 0, kipp = 0, ao = 0.95) => { let cd = Math.cos(dreh), sd = Math.sin(dreh), ck = Math.cos(kipp), sk = Math.sin(kipp), P = (x, y, z) => { let y2 = y * ck - z * sk, z2 = y * sk + z * ck; return [c[0] + x * cd + z2 * sd, c[1] + y2, c[2] - x * sd + z2 * cd]; }, a = w / 2, e = h / 2, f = d / 2, g = Math.min(w, h) * 0.12; Q.hex([P(-a, -e, f), P(a, -e, f), P(a, e, f), P(-a, e, f), P(-a + g, -e + g, -f), P(a - g, -e + g, -f), P(a - g, e - g, -f), P(-a + g, e - g, -f)], mat, ao); };
    /* ---- Armaturenbrett: Querschnitt entlang der Breite gezogen */
    let hu = K.hutze, hut = (x) => { let d = Math.abs(x - dx) / hu[0]; return d < 1 ? (1 - d ** hu[2]) ** (1 / hu[2]) : 0; }, wrap = K.turm[1] > 0.15,
      bug = (x) => 0.1 * (Math.abs(x) / 0.7) ** 2.2, xb = hb(zE) + 0.02,
      quer = (x) => {
        let z0 = Zw - 0.1 - 0.34 * (Math.abs(x) / 0.72) ** 2.6, ze = zE + bug(x) * 0.35, bei = s * (dx - x), pas = be(0.42, 0.62, bei), y = Y + 0.012 * Math.cos(x * 2) + (wrap ? 0.018 * (1 - pas) : 0) - (K.pasTief ?? 0.012) * pas, r = 0.034;
        ze += pas * (wrap ? 0.09 : 0.035);
        return [[z0, y + 0.004], [gt(z0, ze, 0.45), y + 0.012], [ze + r * 2, y + 0.006], [ze + r * 0.8, y], [ze + r * 0.2, y - r * 0.45], [ze, y - r * 1.4], [ze + 0.004, y - 0.09], [ze + 0.012, y - 0.15], [ze + 0.02, y - 0.17], [ze + 0.014, y - 0.18], [ze + 0.018, y - 0.24], [ze + 0.07, y - 0.36], [ze + 0.2, y - 0.46]];
      }, NX = 48;
    for (let [a, c, mat] of [[0, 9, 0], [9, 13, 1]]) u.grid(NX + 1, c - a, (i, j) => { let x = gt(-xb, xb, i / NX), p = quer(x)[a + j]; return [x, p[1], p[0], -1, [1, 1, 1, 1, 1, 0.95, 0.85, 0.75, 0.55, 0.7, 0.75, 0.5, 0.25][a + j]]; }, mat, !1);
    /* Fuge des Beifahrerairbags und Entfrosterschlitz */
    kasten(u, [0, Y + 0.022, Zw - 0.16], 0.62, 0.003, 0.012, 10, 0, 0);
    let flz = (x) => quer(x)[5][0];
    for (let [w, h, oy] of [[0.3, 0.003, -0.05], [0.3, 0.003, -0.155]]) kasten(u, [-s * 0.42, Y + oy, flz(-s * 0.42) - 0.001], w, h, 0.006, 10);
    kasten(u, [-s * 0.42, Y - 0.235, flz(-s * 0.42) + 0.004], 0.075, 0.026, 0.016, 10);
    /* ---- Hutze mit Instrumenten */
    let cy = Y - 0.03, kz = zE - 0.014, kipp = 0.27, W2 = hu[0], Ht = 0.062, zv = zE - 0.085, bogen = (R, h, e, w) => [Math.sign(Math.cos(w)) * Math.abs(Math.cos(w)) ** (2 / e) * R, Math.abs(Math.sin(w)) ** (2 / e) * h];
    {
      let N = 28, hoch = 0.052 + hu[1] * 0.25;
      u.grid(N + 1, 6, (i, j) => { let w = (i / N) * Math.PI, [x, y] = bogen(W2 + [0.03, 0.03, 0.016, 0.004, -0.002, -0.004][j], hoch + [0.012, 0.012, 0.012, 0.004, -0.002, -0.004][j], hu[2], w), z = [zE + 0.26, zE + 0.03, zv + 0.012, zv, zv + 0.006, kz + 0.02][j]; if (j < 3) y -= [0.03, 0.004, 0][j]; return [dx + x, cy - 0.055 + (y * (hoch + 0.055)) / hoch + (j === 5 ? 0.0 : 0), z - 0.0 * y, -1, [1, 1, 1, 1, 0.6, 0.3][j]]; }, 0, !1);
      let w = W2 * 2 + 0.01, h = 0.17; K.kb = w; K.kh = h;
      /* Trägerplatte folgt innen der Hutze */
      { let ck = Math.cos(kipp), sk = Math.sin(kipp), T = [], NN = 24, no = [0, sk, -ck]; for (let i = 0; i <= NN; i++) { let x = -w / 2 + (w * i) / NN, q = Math.min(1, Math.abs(x) / W2), ob = Math.min(h / 2, (-0.055 + (hoch + 0.055) * (1 - q ** hu[2]) ** (1 / hu[2])) / ck + 0.004), un = -h / 2; T.push([[un, ob].map((y) => [[dx + x, cy + y * ck, kz + y * sk], 0.5 - x / w, 0.8125 + (y / h) * 0.375])]); }
        for (let i = 0; i < NN; i++) { let [a, c] = T[i][0], [d, e] = T[i + 1][0]; if (c[0][1] <= a[0][1] && e[0][1] <= d[0][1]) continue; for (let t of [[a, d, e], [a, e, c]]) u.tri(t[0][0], t[1][0], t[2][0], 8, t.map((q) => q[1]), t.map((q) => q[2]), 0, [no, no, no]); } }
      kasten(u, [dx, cy - 0.098, zE - 0.03], W2 * 2 + 0.05, 0.05, 0.09, 0, 0, 0.1, 0.8);
      kissen(u, [dx, cy - 0.125, zE - 0.13], [0.046, 0.036, 0.09], 0.6, 0.6, 14);     // Lenksäule
      for (let k of [1, -1]) { let c = [dx + k * 0.1, cy - 0.085, zE - 0.15]; zyl(u, c, 0.0075, 0.085, 10, [k, 0.12, -0.12], 8); zyl(u, [c[0] + k * 0.075, c[1] + 0.009, c[2] - 0.009], 0.011, 0.03, 10, [k, 0.12, -0.12], 8); }
    }
    /* ---- Luftdüsen */
    let duese = (x, y, w, h, rund, dreh = 0, zz) => {
      let z = zz ?? flz(x) - 0.004;
      if (rund) { ringF(u, [x, y, z - 0.004], w * 0.5, 0.0055, K.ring || K.f[3] > "#6" ? 2 : 3); zyl(u, [x, y, z + 0.03], w * 0.48, 0.028, 9 + 1, [0, 0, -1], 18, 10); for (let i = -2; i <= 2; i++) { let q = i * w * 0.17; kasten(u, [x, y + q, z + 0.002], 2 * Math.sqrt(Math.max(0, (w * 0.46) ** 2 - q * q)), 0.0045, 0.02, 1, dreh, 0.35); } kasten(u, [x, y, z - 0.006], 0.012, w * 0.3, 0.01, 3, dreh); return; }
      kasten(u, [x, y, z + 0.006], w + 0.012, h + 0.012, 0.016, 3, dreh); kasten(u, [x, y, z + 0.0], w, h, 0.012, 10, dreh);
      let m = Math.max(3, Math.round(h / 0.012)); for (let i = 0; i < m; i++) kasten(u, [x, y - h / 2 + (h * (i + 0.5)) / m, z - 0.004], w * 0.96, 0.0042, 0.014, 1, dreh, 0.4);
      kasten(u, [x, y, z - 0.011], 0.022, 0.009, 0.008, 3, dreh);
    };
    let [tw, tn, auf, tf] = K.turm, tm = 0, dr = -s * tn, tx = s * tn * 0.12, D = K.dues, y0 = Y - 0.065, seitR = ["rund", "rundband", "kugel", "wrap"].includes(D) || id === "boxer", xs = xb - 0.095;
    duese(s * xs, Y - 0.075, seitR ? 0.075 : 0.085, 0.05, seitR); duese(-s * xs, Y - 0.075, seitR ? 0.075 : 0.085, 0.05, seitR);
    /* ---- Mittelteil */
    let zt = zE - 0.022 - (wrap ? 0.03 : 0), vent = { doppel: 0.055, flach: 0.04, oval: 0.055, rund: 0.075, kugel: 0.075, hoch: 0.05, rundband: 0.07, aussen: 0, wrap: 0.05 }[D], top = Y - 0.022, hoeh = { tasten: 0.028, radio: 0.058, radio2: 0.11, klima: 0.05, regler: 0.06, schieber: 0.055, glanz: 0.03, uhren: 0.055, knopfband: 0, klappe: 0.11, klappefach: 0.03, fach: 0.05 }, ges = vent + 0.025 + auf.reduce((a, k) => a + hoeh[k] + 0.006, 0), unten = top - ges - 0.02, tmat = tf ? 12 : 14;
    { /* Träger mit runden Kanten, unten zurückweichend */
      let N = 10; u.grid(N + 1, 7, (i, j) => { let k = i / N, y = gt(top + 0.01, unten, k), w = tw / 2 + 0.018 - 0.012 * k, z = zt + 0.05 * k * k + (k === 0 ? 0.03 : 0), cd = Math.cos(dr), sd = Math.sin(dr), [x, q] = [[-w, 0.11], [-w, 0.012], [-w + 0.012, 0], [0, -0.004], [w - 0.012, 0], [w, 0.012], [w, 0.11]][j]; return [tx + x * cd + q * sd, y, z - x * sd * 0.6 + q, -1, [0.5, 0.9, 1, 1, 1, 0.9, 0.5][j]]; }, tmat, !1); }
    let py = top - 0.012, turmZ = (y) => { let k = lt((top + 0.01 - y) / (top + 0.01 - unten), 0, 1); return zt + 0.05 * k * k - 0.005; }, vx = tw / 4;
    if (D === "doppel" || D === "flach" || D === "hoch") for (let k of [1, -1]) duese(tx + k * vx * 1.02, py - vent / 2, tw / 2 - 0.018, vent - 0.004, 0, dr, turmZ(py - vent / 2) - k * vx * Math.sin(dr) * 0.6);
    if (D === "oval") for (let k of [1, -1]) duese(tx + k * vx * 1.04, py - vent / 2, tw / 2 - 0.03, vent, 0, dr, turmZ(py - vent / 2) - k * vx * Math.sin(dr) * 0.6);
    if (D === "rund" || D === "kugel") for (let k of [1, -1]) duese(tx + k * vx * 1.05, py - vent / 2, vent, vent, 1, dr, turmZ(py - vent / 2) - k * vx * Math.sin(dr) * 0.6);
    if (D === "wrap") { duese(tx + s * vx * 1.1, py - 0.03, 0.055, 0.055, 1, dr, turmZ(py) + 0.0); duese(tx - s * (tw / 2 + 0.075), Y - 0.06, 0.07, 0.055, 0, 0); }
    if (D === "rundband") { kasten(u, [tx, py - vent / 2, turmZ(py) + 0.002], tw + 0.02, vent + 0.012, 0.012, 12); duese(tx + s * tw * 0.36, py - vent / 2, 0.062, 0.062, 1, 0, turmZ(py) - 0.004); for (let i = 0; i < 3; i++) { zyl(u, [tx + s * (tw * 0.1 - i * 0.058), py - vent / 2, turmZ(py) - 0.002], 0.02, 0.018, 3, [0, 0, -1], 18, 2, 0.017); kasten(u, [tx + s * (tw * 0.1 - i * 0.058), py - vent / 2, turmZ(py) - 0.022], 0.005, 0.026, 0.006, 3); } duese(tx - s * (tw / 2 + 0.06), Y - 0.075, 0.062, 0.062, 1); }
    if (D === "aussen") for (let k of [1, -1]) duese(dx + k * (W2 + 0.075), Y - 0.055, 0.09, 0.04, 0);
    py -= vent + 0.012;
    /* Zeilen des Mittelteils liegen im Bild untereinander */
    let zeile = 0, bild = [];
    for (let k of auf) {
      let h = hoeh[k]; if (!h) continue;
      let c = [tx, py - h / 2, turmZ(py - h / 2) - 0.002], w = tw - 0.006, v1 = 0.6 - zeile, v0 = v1 - h * 1.5; zeile += h * 1.5 + 0.012; bild.push([k, v0, v1, h, w]);
      kasten(u, [c[0], c[1], c[2] + 0.004], w + 0.006, h + 0.003, 0.012, k === "glanz" ? 3 : k.startsWith("klappe") || k === "fach" ? 14 : 10, dr);
      k.startsWith("klappe") || k === "fach" || platte(u, [c[0], c[1], c[2] - 0.0045], w, h - 0.002, 0.04, dr, [0, v0, 0.5, v1]);
      let kn = (x, y, r, t = 0.014, m = 3, kap = 14) => { let cd = Math.cos(dr), sd = Math.sin(dr); zyl(u, [c[0] + x * cd, c[1] + y, c[2] - x * sd - 0.004], r, t, m, [-sd, 0.03, -cd], 16, kap, r * 0.88); kasten(u, [c[0] + x * cd - sd * t, c[1] + y + r * 0.45, c[2] - x * sd - 0.005 - t], 0.0025, r * 0.8, 0.002, 7 + 1 - 1, dr); };
      if (k === "radio") for (let q of [1, -1]) kn(q * (w / 2 - 0.018), 0.004, 0.011);
      if (k === "radio2") for (let q of [1, -1]) kn(q * (w / 2 - 0.022), h * 0.2, 0.012);
      if (k === "regler") for (let q of [-1, 0, 1]) kn(q * w * 0.31, 0, 0.022, 0.018, 3, 14);
      if (k === "klappe") kasten(u, [c[0], c[1], c[2] - 0.006], w, h - 0.012, 0.012, 12, dr, -0.06);
      if (k === "uhren") for (let q of [-1, 0, 1]) ringF(u, [c[0] + q * w * 0.31, c[1], c[2] - 0.006], 0.0235, 0.003, 2);
      py -= h + 0.006;
    }
    /* Zusatzinstrumente, Bildschirm oder Uhr oben in der Mitte */
    if (K.pod) {
      let c = [tx + s * 0.0, Y + 0.036, zE + 0.05];
      if (K.pod === "drei") for (let q of [-1, 0, 1]) { let p = [c[0] + q * 0.066, c[1], c[2] + Math.abs(q) * 0.006]; zyl(u, [p[0], p[1] - 0.004, p[2] + 0.09], 0.033, 0.1, 0, [0, 0.12, -1], 20, null, 0.034); ringF(u, [p[0], p[1] + 0.008, p[2] - 0.01], 0.0305, 0.0035, 3, -0.12); platte(u, [p[0], p[1] + 0.0065, p[2] - 0.003], 0.06, 0.06, 0.15, 0, [0.5 + (q + 1) * 0.166, 0.44, 0.5 + (q + 1) * 0.166 + 0.166, 0.6]); }
      else { let w = K.pod === "schirm" ? 0.165 : 0.13, h = K.pod === "schirm" ? 0.078 : 0.036; c[1] = Y + h * 0.42; kissen(u, [c[0], c[1], c[2] + 0.05], [w / 2 + 0.018, h / 2 + 0.016, 0.075], 0.35, 0.3, 0); kasten(u, [c[0], c[1], c[2] - 0.022], w + 0.01, h + 0.01, 0.01, 3, 0, 0.1); platte(u, [c[0], c[1], c[2] - 0.029], w, h, 0.1, 0, [0.5, 0.44, 1, 0.6]); }
    }
    if (K.taster) { let p = [dx - s * (W2 + 0.075) * 1, Y - 0.12]; for (let k of [1, -1]) { let x = dx + k * (W2 + 0.075), z = flz(x) - 0.004; kasten(u, [x, Y - 0.125, z + 0.004], 0.095, 0.08, 0.012, 10); zyl(u, [x + 0.018, Y - 0.108, z], 0.014, 0.014, 3); zyl(u, [x + 0.018, Y - 0.143, z], 0.0135, 0.008, k === s ? 7 : 3, [0, 0, -1], 18, k === s ? 7 : 14); for (let i = 0; i < 3; i++) kasten(u, [x - 0.022, Y - 0.1 - i * 0.022, z - 0.004], 0.026, 0.012, 0.008, 1); } }
    /* ---- Mittelkonsole, Schalthebel, Handbremse */
    let ky = unten + 0.02, bo = 0.42;
    u.grid(9, 6, (i, j) => { let k = i / 8, z = gt(zt + 0.06, auge[2] + 0.05, k), y = gt(ky, bo + 0.17, be(0, 0.35, k)) , w = gt(tw / 2 + 0.01, 0.1, be(0, 0.5, k)), [x, q] = [[-w - 0.015, -0.22], [-w, -0.012], [-w + 0.02, 0], [w - 0.02, 0], [w, -0.012], [w + 0.015, -0.22]][j]; return [x, y + q, z, -1, [0.3, 0.8, 0.9, 0.9, 0.8, 0.3][j]]; }, 1, !1);
    let sz = zt - 0.17, sy = bo + 0.175; ky = sy;
    ringF(u, [0, sy + 0.004, sz], 0.052, 0.006, tf ? 12 : 3, Math.PI / 2);
    u.grid(13, 5, (i, j) => { let w = (i / 12) * 6.28318, r = [0.05, 0.036, 0.024, 0.014, 0.009][j], y = [0.002, 0.03, 0.055, 0.085, 0.11][j]; return [Math.cos(w) * r * (1 + 0.1 * Math.cos(4 * w)), sy + y, sz - y * 0.18 + Math.sin(w) * r, -1, 0.5 + j * 0.1]; }, 4);
    zyl(u, [0, sy + 0.1, sz - 0.018], 0.006, 0.05, 6, [0, 1, -0.18], 8);
    let kk = K.knauf; kissen(u, [0, sy + 0.172, sz - 0.031], kk === "birne" ? [0.021, 0.034, 0.021] : kk === "alu" ? [0.019, 0.032, 0.019] : [0.026, 0.026, 0.026], 1, 1, kk === "alu" || kk === "kugelm" ? 6 : 4, 0, 8);
    zyl(u, [-s * 0.045, sy + 0.0, sz - 0.25], 0.013, 0.17, 4, [0, 0.42, 1], 10, 3);
    /* ---- Türen, Säulen, Dach */
    for (let k of [1, -1]) {
      let zv_ = zE + 0.16, zh = auge[2] - 0.35, N = 12, x = (z) => k * (hb(z) + 0.012), ys = (z) => n.S(z) - 0.01;
      u.grid(N + 1, 9, (i, j) => { let z = gt(zv_, zh, i / N), Y1 = ys(z), [q, d] = [[0.03, 0.06], [0.012, 0.022], [0, 0.004], [-0.03, -0.004], [-0.075, 0], [-0.19, 0.02], [-0.2, 0.012], [-0.38, 0.018], [-0.55, 0.03]][j]; return [x(z) + k * d, Y1 + q, z, -1, [0.6, 0.9, 1, 1, 0.9, 0.7, 0.6, 0.55, 0.3][j]]; }, 1);
      u.grid(N + 1, 2, (i, j) => { let z = gt(zE - 0.02, zh, i / N), Y1 = ys(z); return [x(z) + k * [-0.0035, 0.0145][j], Y1 - [0.07, 0.185][j], z, -1, [0.95, 0.8][j]]; }, 5);
      kissen(u, [x(zE - 0.36) - k * 0.03, ys(zE) - 0.235, zE - 0.36], [0.032, 0.024, 0.23], 0.5, 0.5, 1);
      kissen(u, [x(zE - 0.12) - k * 0.004, ys(zE) - 0.075, zE - 0.12], [0.012, 0.02, 0.05], 0.5, 0.5, tf ? 12 : 3); kissen(u, [x(zE - 0.12) - k * 0.014, ys(zE) - 0.075, zE - 0.125], [0.006, 0.008, 0.03], 0.6, 0.6, 2);
      /* A-Säule zwischen Front- und Seitenscheibe, genau wie außen */
      let uW = (B.uW ?? 0.6) + 0.035, uS = (B.uS ?? 0.79) - 0.02, M = 10;
      u.grid(M + 1, 5, (i, j) => { let v = 0.02 + (i / M) * 0.98, p = n.kab(gt(uW, uS, [0, 0.12, 0.5, 0.88, 1][j]), v), q = [0, 0.012, 0.018, 0.012, 0][j]; return [k * (p[0] - q * 0.8), p[1] - q * 0.2, p[2] - q * 0.7, -1, 0.9]; }, 13 + 2);
      /* Dachholm und B-Säule */
      u.grid(13, 4, (i, j) => { let q = gt(uS, 1.95, i / 12), a = n.kab(q, 0.86), c = n.kab(q, 1), e = [a, [a[0] - 0.02, a[1] + 0.012, a[2]], [c[0] - 0.035, c[1] - 0.03, c[2]], [c[0] - 0.1, c[1] - 0.022, c[2]]][j]; return [k * e[0], e[1], e[2], -1, 0.85]; }, 15);
      let bz = b.bp - 0.02; u.grid(8, 3, (i, j) => { let v = i / 7, q = 1 + n.suche((w) => n.kab(1 + w, v)[2], bz + [0.04, 0, -0.06][j]), p = n.kab(q, v); return [k * (p[0] - [0.004, 0.03, 0.03][j]), p[1], p[2], -1, 0.8]; }, 15);
      /* Außenspiegel */
      let mz = b.zw - 0.22, mx = k * (n.hw(mz) * 0.93 + 0.085), my = n.belt(mz) + 0.055; kissen(u, [mx, my, mz + 0.03], [0.08, 0.05, 0.05], 0.5, 0.6, 9); platte(u, [mx, my, mz - 0.024], 0.13, 0.078, 0, k * 0.25, [0, 0, 1, 1], 13);
    }
    /* Himmel, Sonnenblenden, Innenspiegel */
    u.grid(9, 13, (i, j) => { let z = gt(B.zf + 0.005, auge[2] - 0.4, i / 8), x = gt(-1, 1, j / 12) * (n.rwz(Math.min(z, B.zf)) - 0.02); return [x, n.dach(x, Math.max(B.zr, z)) - 0.035 + (i ? 0 : 0.012), z, -1, 0.9]; }, 15);
    for (let k of [1, -1]) kissen(u, [k * 0.31, n.T(B.zf) - 0.05, B.zf - 0.075], [0.17, 0.009, 0.07], 0.5, 0.3, 15, 0, 6, 0.1);
    { let c = [0, n.T(B.zf) - 0.062, B.zf + 0.05]; zyl(u, [0, c[1] + 0.055, c[2] + 0.02], 0.006, 0.06, 10, [0, -1, -0.3], 8); kissen(u, [c[0], c[1], c[2]], [0.1, 0.027, 0.018], 0.45, 0.45, 10, s * 0.24); platte(u, [c[0] - s * 0.004, c[1], c[2] - 0.0215], 0.184, 0.043, 0, s * 0.24, [0, 0, 1, 1], 13); }
    /* ---- Haube und Wischer vor der Scheibe */
    u.grid(15, 17, (i, j) => { let z = gt(B.zw - 0.02 , n.Lh - n.fp(B.hn) - 0.05, i / 14), q = gt(-1, 1, j / 16), x = q * (n.hw(z) - 0.03); return [x, n.top0(x, z) + 0.002, z, -1, 1]; }, 9);
    for (let k of [0, 1]) { let P = Array.from({ length: 7 }, (_, i) => { let x = gt(k ? -0.08 : 0.5, k ? -0.6 : -0.04, i / 6), q = n.suche((w) => -n.kab(w, 0.08)[0], -Math.abs(x)), p = n.kab(q, 0.05 + i * 0.006); return [x * 1, p[1] + 0.012, p[2]]; }); u.grid(7, 3, (i, j) => [P[i][0], P[i][1] + [0, 0.012, 0][j], P[i][2] + [-0.01, 0, 0.01][j], -1, 0.8], 10); }
    /* Boden und Spritzwand */
    u.grid(2, 4, (i, j) => [i ? 0.95 : -0.95, [Y - 0.02, 0.32, 0.26, 0.26][j], [Zw - 0.12, zE + 0.42, zE + 0.2, auge[2] - 0.6][j], -1, 0.25], 14);
    /* ---- Vordersitz des Beifahrers am Bildrand */
    kissen(u, [-s * 0.36, 0.5, auge[2] + 0.2], [0.24, 0.075, 0.27], 0.4, 0.45, 5);
    /* ---- Lenkrad, Ursprung in der Nabe */
    let [sp, nabe, met, zwei] = K.lenk, R = 0.183, rm = 4;
    ringF(L, [0, 0, 0], R, 0.0155, rm, 0, 44, 9);
    if (zwei && zwei > "#a0" && zwei < "#a9") { ringF(L, [0, 0, 0], R, 0.0162, 12, 0, 10, 9, 0.17, 0.33); ringF(L, [0, 0, 0], R, 0.0162, 12, 0, 10, 9, 0.67, 0.83); }
    else if (zwei) for (let i = 0; i < 44; i++) { let w = (i / 44) * 6.28318; kasten(L, [Math.cos(w) * (R - 0.0145), Math.sin(w) * (R - 0.0145), -0.007], 0.004, 0.004, 0.004, 7); }
    let speiche = (w, br0, br1, mat) => L.grid(7, 5, (i, j) => { let k = i / 6, r = gt(0.035, R - 0.006, k), q = gt(br0, br1, k) * [-1, -0.8, 0, 0.8, 1][j] * 0.5, z = gt(-0.012, 0.004, k * k) + [0.012, 0, -0.005, 0, 0.012][j]; return [Math.cos(w) * r - Math.sin(w) * q, Math.sin(w) * r + Math.cos(w) * q, z, -1, 0.95]; }, mat),
      wi = sp === 3 ? [0.1, Math.PI - 0.1, -Math.PI / 2] : [0.22, Math.PI - 0.22, -Math.PI / 2 - 0.62, -Math.PI / 2 + 0.62];
    wi.forEach((w, i) => { speiche(w, 0.075, i < 2 ? 0.045 : 0.05, 3 + 1); met && (speiche(w, 0.04, 0.026, 6)); });
    if (nabe === "schild") kissen(L, [0, -0.006, -0.012], [0.085, 0.056, 0.024], 0.55, 0.5, 4); else if (nabe === "breit") kissen(L, [0, -0.004, -0.012], [0.078, 0.062, 0.026], 0.75, 0.7, 4); else { kissen(L, [0, 0, -0.01], [0.066, 0.066, 0.024], 0.9, 0.9, 4); ringF(L, [0, 0, -0.032], 0.026, 0.003, tf || met ? 6 : 3); }
    L.box(0, 0, -0.034, 0.03, 0.006, 0.004, tf ? 12 : 3);
    for (let q of [1, -1]) kasten(L, [q * 0.115, 0.012, -0.012], 0.03, 0.016, 0.01, 3);
    return { u, L, K, s, dx, auge, nab: [dx, cy - 0.046, zE - 0.245], kl: [dx, cy, kz], kipp, bild, motor, tw, pod: [tx, Y, zE], xs: s * (xb - 0.03) };
  }

  /* Bild für Instrumente (obere drei Achtel), Mittelteil links unten, Zusatzinstrumente rechts */
  function innenraumBild(cv, M, id) {
    let c = cv.getContext("2d"), S = cv.width, K = M.K, hell = K.hell, ink = K.weiss ? "#050608" : hell, H = S * 0.375, ppm = S / K.kb;
    c.fillStyle = "#08090b"; c.fillRect(0, 0, S, S);
    let kreis = (x, y, r, f, st, w) => { c.beginPath(); c.arc(x, y, r, 0, 7); f && ((c.fillStyle = f), c.fill()); st && ((c.strokeStyle = st), (c.lineWidth = w), c.stroke()); },
      text = (t, x, y, g, f, fo = SCHRIFT) => { c.font = "bold " + g + "px " + fo; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = f; c.fillText(t, x, y); },
      eck = (x, y, w, h, r, f, st, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); f && ((c.fillStyle = f), c.fill()); st && ((c.strokeStyle = st), (c.lineWidth = lw), c.stroke()); },
      blatt = (x, y, r, gross) => { kreis(x, y, r * 1.06, "#050607", K.ring ? "#5d6266" : "#2c3036", r * (K.ring ? 0.06 : 0.035)); let g = c.createRadialGradient(x, y - r * 0.3, 0, x, y, r); (K.weiss ? [[0, "#66655f"], [1, "#4b4a45"]] : [[0, "#15181d"], [1, "#07080a"]]).forEach((q) => g.addColorStop(...q)); kreis(x, y, r, g); },
      strich = (x, y, a, r0, r1, w, f) => { c.beginPath(); c.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); c.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); c.lineWidth = w; c.strokeStyle = f; c.stroke(); },
      skala = (x, y, r, max, teil, rot, txt, unter, ew) => { for (let i = 0; i <= teil * unter; i++) { let v = (i / (teil * unter)) * max, a = 2.3 + (4.82 * i) / (teil * unter), g = i % unter === 0, f = v >= rot ? "#ff3a26" : ink; strich(x, y, a, r * (g ? 0.78 : 0.86), r * 0.95, r * (g ? 0.035 : 0.016), f); g && text(txt(v), x + Math.cos(a) * r * 0.61, y + Math.sin(a) * r * 0.61, r * (max > 20 ? 0.155 : 0.21), f); } text(ew, x, y + r * 0.42, r * 0.13, ink); },
      klein = (x, y, r, a, b2, wert, zeig = !0) => { blatt(x, y, r); for (let i = 0; i <= 8; i++) strich(x, y, 3.65 + i * 0.247, r * 0.72, r * 0.92, r * (i % 4 ? 0.05 : 0.09), i > 7 || (i === 0 && a === "E") ? "#ff4a30" : ink); text(a, x - r * 0.56, y + r * 0.14, r * 0.34, ink); text(b2, x + r * 0.56, y + r * 0.14, r * 0.34, ink); zeig && strich(x, y + r * 0.1, wert, -r * 0.15, r * 0.72, r * 0.09, "#ff4a26"); kreis(x, y + r * 0.1, r * 0.13, "#33373c"); };
    M.zeiger = []; M.zf = [0.994, 0.006];
    /* Instrumententräger */
    let g0 = c.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, "#040506"); g0.addColorStop(1, "#111317"); c.fillStyle = g0; c.fillRect(0, 0, S, H);
    let maxT = Math.ceil(M.motor.red / 1000) + 1, maxV = ["kuro", "aeon", "zephyr", "levant"].includes(id) ? 320 : 260;
    for (let [a, x0, y0, r0] of K.uhr) {
      let x = S / 2 + x0 * ppm, y = H / 2 - y0 * ppm, r = r0 * ppm;
      if (a === "t") { blatt(x, y, r); skala(x, y, r, maxT, maxT, M.motor.red / 1000, (v) => Math.round(v), 5, "×1000"); M.zeiger.push(["t", x0, y0, r0, maxT]); }
      if (a === "v") { blatt(x, y, r); skala(x, y, r, maxV, maxV / 20, 1e9, (v) => (Math.round(v) % 40 === 0 || r0 > 0.052 ? Math.round(v) : ""), 2, "km/h"); M.zeiger.push(["v", x0, y0, r0, maxV]); }
      if (a === "f" || a === "w" || a === "o") { klein(x, y, r, a === "f" ? "E" : a === "w" ? "C" : "L", a === "f" ? "F" : "H", a === "f" ? 5.25 : 4.75); }
      if (a === "bogen") {
        let cx = S * 0.5, cy2 = H - (0.78 - 0.625) * S, q = 1 / (0.375 / 0.42);
        for (let i = 0; i < 60; i++) { let w = Math.PI * (1 - (i + 0.5) / 60), A = (R) => [cx + Math.cos(w) * R * S, cy2 - (Math.sin(w) * R * S * q) / 2.5], p = A(0.3), z = A(0.385); c.beginPath(); c.moveTo(...p); c.lineTo(...z); c.lineWidth = S * 0.011; c.strokeStyle = i > 53 ? "#ff3a26" : hell; c.stroke(); }
        for (let i = 0; i <= 10; i++) { let w = Math.PI * (1 - i / 10); text(i, cx + Math.cos(w) * 0.25 * S, cy2 - (Math.sin(w) * 0.25 * S * q) / 2.5, S * 0.024, "#ffe0b0"); }
        text("×1000 1/min", cx, cy2 + S * 0.05, S * 0.016, "#ffe0b0"); text("km/h", cx + S * 0.1, cy2 - S * 0.005, S * 0.02, "#ffe0b0");
      }
    }
    /* Mittelteil */
    for (let [k, v0, v1, h, w] of M.bild) {
      let x = 0, y = (1 - v1) * S, W = S / 2, Hh = (v1 - v0) * S, m = W / w; c.save(); c.beginPath(); c.rect(x, y, W, Hh); c.clip(); c.fillStyle = "#121417"; c.fillRect(x, y, W, Hh);
      let my = y + Hh / 2, taste = (tx, ty, tw, th, t, f = "#c9ccd0") => { eck(tx, ty, tw, th, 4, "#24272c", "#0a0b0d", 2); eck(tx + 2, ty + 2, tw - 4, th * 0.35, 3, "#30343a"); t && text(t, tx + tw / 2, ty + th / 2, Math.min(th * 0.5, tw * 0.34), f); };
      if (k === "tasten" || k === "glanz") { for (let i = 0; i < 5; i++) { let bw = W * 0.17; i === 2 ? (taste(W * 0.02 + i * (bw + W * 0.022), y + Hh * 0.12, bw, Hh * 0.76, ""), c.beginPath(), c.moveTo(W / 2, my - Hh * 0.26), c.lineTo(W / 2 + Hh * 0.28, my + Hh * 0.2), c.lineTo(W / 2 - Hh * 0.28, my + Hh * 0.2), c.closePath(), (c.lineWidth = 5), (c.strokeStyle = "#ff3a30"), c.stroke()) : taste(W * 0.02 + i * (bw + W * 0.022), y + Hh * 0.12, bw, Hh * 0.76, ["HZG", "ASR", "", "HECK", "LUFT"][i], hell); } }
      if (k === "radio" || k === "radio2") { let zw_ = k === "radio2" ? Hh * 0.42 : Hh * 0.46; eck(W * 0.2, y + Hh * 0.08, W * 0.6, zw_, 6, "#07090b", "#33383e", 3); text("FM1  101.3", W * 0.5, y + Hh * 0.08 + zw_ * 0.36, zw_ * 0.42, hell, "monospace"); text("NACHT  CH 3", W * 0.5, y + Hh * 0.08 + zw_ * 0.77, zw_ * 0.24, hell, "monospace"); for (let i = 0; i < 6; i++) taste(W * 0.2 + i * W * 0.101, y + Hh * (k === "radio2" ? 0.56 : 0.64), W * 0.092, Hh * (k === "radio2" ? 0.15 : 0.26), String(i + 1), hell); if (k === "radio2") { eck(W * 0.16, y + Hh * 0.78, W * 0.68, Hh * 0.1, 3, "#030404", "#3a3f45", 2); for (let q of [0.02, 0.88]) for (let i = 0; i < 2; i++) taste(W * q, y + Hh * (0.56 + i * 0.2), W * 0.1, Hh * 0.16, ["AM", "FM", "CD", "TA"][i + (q > 0.5 ? 2 : 0)]); } }
      if (k === "klima") { eck(W * 0.34, y + Hh * 0.14, W * 0.32, Hh * 0.5, 5, "#07090b", "#33383e", 3); text("21.0°", W * 0.5, y + Hh * 0.4, Hh * 0.32, hell, "monospace"); for (let i = 0; i < 4; i++) { let q = i < 2 ? 0.04 + i * 0.145 : 0.69 + (i - 2) * 0.145; taste(W * q, y + Hh * 0.14, W * 0.13, Hh * 0.34, ["AUTO", "A/C", "−", "+"][i], hell); taste(W * q, y + Hh * 0.55, W * 0.13, Hh * 0.34, ["AUS", "↻", "▲", "▼"][i], hell); } }
      if (k === "regler") for (let q of [-1, 0, 1]) { let kx = W / 2 + q * W * 0.31, r = 0.0285 * m; for (let i = 0; i <= 8; i++) { let a = 2.5 + i * 0.518; strich(kx, my, a, r * 0.92, r * 1.06, 4, i > 5 && q === 0 ? "#ff5038" : i < 3 && q === 0 ? "#6aa8ff" : hell); } }
      if (k === "schieber") for (let i = 0; i < 3; i++) { let yy = y + Hh * (0.24 + i * 0.27); eck(W * 0.24, yy - 4, W * 0.62, 8, 4, "#020303", "#3a3f45", 2); eck(W * (0.36 + i * 0.16), yy - 13, 24, 26, 4, "#3b4046", "#000", 2); text(["◐", "KALT", "AUS"][i], W * 0.13, yy, Hh * 0.13, i === 1 ? "#7fb2ff" : hell); i === 1 && ((c.fillStyle = "#ff5038"), c.fillRect(W * 0.7, yy + 10, W * 0.14, 5), (c.fillStyle = "#6aa8ff"), c.fillRect(W * 0.26, yy + 10, W * 0.14, 5)); }
      if (k === "uhren") for (let q of [-1, 0, 1]) klein(W / 2 + q * W * 0.31, my, 0.0225 * m, ["0", "V", "L"][q + 1], ["2", "16", "H"][q + 1], 4.4 + q * 0.35);
      c.restore();
    }
    c.fillStyle = "#ff4a28"; c.fillRect(S * 0.98, S * 0.98, S * 0.02, S * 0.02);
    /* oben in der Mitte */
    let px = S / 2, y1 = S * 0.4, w1 = S / 2, h1 = S * 0.16;
    if (K.pod === "drei") for (let i = 0; i < 3; i++) klein(px + (i + 0.5) * S * 0.166, y1 + h1 / 2, S * 0.076, ["0", "V", "L"][i], ["8", "16", "H"][i], [4.3, 5, 4.6][i]);
    if (K.pod === "uhr") { c.fillStyle = "#050608"; c.fillRect(px, y1, w1, h1); text("23:47   7.5°C", px + w1 / 2, y1 + h1 / 2, h1 * 0.4, hell, "monospace"); }
    if (K.pod === "schirm") { c.fillStyle = "#04121d"; c.fillRect(px, y1, w1, h1); text("MULTI", px + w1 * 0.14, y1 + h1 * 0.13, h1 * 0.12, "#9fd4f2"); for (let i = 0; i < 3; i++) { let yy = y1 + h1 * (0.32 + i * 0.22); text(["LADEDR.", "ÖL °C", "WASSER"][i], px + w1 * 0.16, yy, h1 * 0.12, "#d5e9f4"); for (let j = 0; j < 22; j++) eck(px + w1 * (0.32 + j * 0.028), yy - h1 * 0.065, w1 * 0.02, h1 * 0.13, 1, j < [9, 13, 11][i] ? (j > 16 ? "#ff5038" : "#48c8ee") : "#0e2c3e"); } }
  }

  /* 3D-Cockpit der laufenden Fahrt anzeigen und bewegen */
  function cockpit3D(app) {
    let an = Nt.d.set.cam === 4 && app.R && !app.R.done && app.R.state !== "grid", C = app.ck;
    if (!an) { C && (C.g.visible = !1); return; }
    let id = app.cfg.car, look = app.cars[0].look, key = id + JSON.stringify(look.paint.body) + (look.low || 0);
    if (!C || C.key !== key) { C && C.weg(); C = app.ck = cockpitNeu(id, look, app.cars[0], key); }
    C.g.parent !== app.sc && app.sc.add(C.g); C.g.visible = !0;
    let car = app.R.me, w = app.cars[0].group; C.g.position.copy(w.position); C.g.rotation.order = w.rotation.order; C.g.rotation.copy(w.rotation); C.g.position.y -= app.cars[0].S.low; C.g.updateMatrixWorld(); C.mat.uniforms.uInv.value.copy(C.g.matrixWorld).invert();
    C.rad.rotation.z = (C.st = (C.st || 0) + ((car.st || 0) - (C.st || 0)) * 0.35) * 2.1;
    for (let [m, a, max] of C.zeiger) { let v = a === "t" ? drehzahl(MOTOR[id], car.rpm) / 1000 : Math.abs(car.sp) * 3.6, q = lt(v / max, 0, 1.02), z = 2.3 + 4.82 * q; m.userData.w = m.userData.w == null ? z : m.userData.w + (z - m.userData.w) * 0.5; m.rotation.z = m.userData.w; }
    C.mat.uniforms.uRpm.value = C.bogen ? lt(drehzahl(MOTOR[id], car.rpm) / 10000, 0, 1) : -1;
    let sp = Math.round(Math.abs(car.sp) * 3.6), ga = car.sp < -0.3 ? "R" : String(car.gear), no = Math.round(lt(car.nos ?? 0, 0, 1) * 20), hz = car.rpm > 0.95 ? 1 : 0, t = sp + "|" + ga + "|" + no + "|" + hz;
    if (t !== C.txt) {
      C.txt = t; let c = C.zc.getContext("2d"); c.fillStyle = "#020303"; c.fillRect(0, 0, 256, 128); c.textBaseline = "middle"; c.textAlign = "center"; c.fillStyle = hz ? "#ff4a30" : C.hell; c.font = "bold 74px monospace"; c.fillText(ga, 38, 46); c.fillStyle = C.hell; c.fillText(sp, 160, 46);
      for (let i = 0; i < 20; i++) { c.fillStyle = i < no ? "#46b8ff" : "#0c1a24"; c.fillRect(8 + i * 12, 96, 9, 22); } C.zt.needsUpdate = !0;
    }
  }
  function cockpitNeu(id, look, auto, key) {
    let M = innenraumBauen(id, look), cv = document.createElement("canvas"), hoch = grafikStufe(Nt.d.set.q) !== "niedrig"; cv.width = cv.height = hoch ? 2048 : 1024; innenraumBild(cv, M, id);
    let tex = (c) => { let l = new di(c); l.generateMipmaps = !0; l.minFilter = ri; l.anisotropy = 4; l.colorSpace = Fe; return l; }, bt = tex(cv), zc = document.createElement("canvas"); zc.width = 256; zc.height = 128; let zt = tex(zc), F = M.K.f.map(farbe3), hell = farbe3(M.K.hell), v4 = (c, g) => new ae(c[0], c[1], c[2], g);
    let dun = (c, k) => c.map((v) => v * k), mat = new we({ vertexShader: IV, fragmentShader: IF, side: Ie, uniforms: { uEnv: Je.uEnv, uAmb: Je.uAmb, uSky: Je.uSky, uLampC: Je.uLampC, uGar: Je.uGar, uLamp: auto.mat.uniforms.uLamp, uFw: auto.mat.uniforms.uFw, uBild: { value: bt }, uZif: { value: zt }, uHell: { value: new Z(...hell) }, uGl3: { value: new Z(...M.kl) }, uRpm: { value: -1 }, uInv: { value: auto.group.matrixWorld.clone() },
      uF: { value: [v4(F[0], 0.5), v4(F[1], 0.4), v4([0.25, 0.26, 0.27], 0.9), v4([0.012, 0.013, 0.015], 1), v4([0.018, 0.019, 0.021], 0.6), v4(F[2], 0.15), v4([0.36, 0.37, 0.39], 1), v4([0.55, 0.03, 0.02], 0.5), v4([1, 1, 1], 0.3), v4(farbe3(look.paint.body.c), 1), v4([0.006, 0.007, 0.008], 0.4), v4([1, 1, 1], 0), v4(dun(F[3], 0.5), 0.7), v4([0.3, 0.33, 0.36], 1), v4(dun(F[0], 0.8), 0.5), v4(F[4], 0.12)] } } });
    let g = new ni(), netz = (u) => { let G = u.geo(); G.deleteAttribute("aW"); let m = new se(G, mat); m.layers.set(1); m.frustumCulled = !1; return m; };
    g.add(netz(M.u));
    let neig = new ni(), rad = netz(M.L); neig.position.set(...M.nab); neig.rotation.x = 0.4; neig.add(rad); g.add(neig);
    /* Zeiger drehen sich vor dem Zifferblatt */
    let ebene = new ni(); ebene.position.set(...M.kl); ebene.rotation.x = M.kipp; g.add(ebene); let zeiger = [];
    for (let [a, x, y, r, max] of M.zeiger) { let q = new ih(); q.hex([[-r * 0.18, -r * 0.035, 0], [-r * 0.18, r * 0.035, 0], [r * 0.84, r * 0.012, 0], [r * 0.84, -r * 0.012, 0], [-r * 0.18, -r * 0.035, -0.0012], [-r * 0.18, r * 0.035, -0.0012], [r * 0.84, r * 0.012, -0.0012], [r * 0.84, -r * 0.012, -0.0012]], 8); for (let i = 0; i < q.a.length; i += 3) { q.a[i + 1] = M.zf[0]; q.a[i + 2] = M.zf[1]; } let m = netz(q), h = new ni(); h.position.set(-x, y, -0.006); h.rotation.z = Math.PI; h.add(m); ebene.add(h); zeiger.push([m, a, max]); }
    /* Digitalanzeige unter den Uhren */
    { let q = new ih(), w = M.K.uhr[0][0] === "bogen" ? 0.1 : 0.062, h = w / 2, y = M.K.uhr[0][0] === "bogen" ? -0.024 : -0.068, P = [[w / 2, y - h / 2, 0, 0], [-w / 2, y - h / 2, 1, 0], [-w / 2, y + h / 2, 1, 1], [w / 2, y + h / 2, 0, 1]], N3 = [[0, 0, -1], [0, 0, -1], [0, 0, -1]]; for (let [i, j, k] of [[0, 1, 2], [0, 2, 3]]) q.tri([P[i][0], P[i][1], -0.004], [P[j][0], P[j][1], -0.004], [P[k][0], P[k][1], -0.004], 11, [P[i][2], P[j][2], P[k][2]], [P[i][3], P[j][3], P[k][3]], 0, N3); ebene.add(netz(q)); }
    return { g, rad, zeiger, mat, key, zc, zt, hell: M.K.hell, bogen: M.K.uhr[0][0] === "bogen", auge: M.auge, weg() { g.parent && g.parent.remove(g); g.traverse((o) => o.geometry && o.geometry.dispose()); mat.dispose(); bt.dispose(); zt.dispose(); } };
  }
