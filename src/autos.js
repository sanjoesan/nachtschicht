  /* ------------------------------------------------------------------
     Karosserien. Proportionen der Fahrzeugklasse, eigene Formen, keine Logos.
     Koordinaten in Metern: x ab Wagenmitte, y ab Boden, z nach vorn (Mitte = 0).
     fo  vorderer Überhang      nd/nl Abfall und Länge der Nasenrundung
     ft/fl Breite und Rundung vorn   rt/rl hinten   ny Pfeilung der Front
     sq  Kantigkeit der Flanke 0..1  hip Taille  fb [vorn, hinten] Kotflügelbacken
     cp/cs Beginn und Neigung der C-Säule   lh/th Höhe der Leuchten
     hp/li Scheinwerfer: Umriss und Linsen  gr Grill  mo Lufteinlässe  fg Nebellampen
     tp/tk Rückleuchten: Umriss und Art     rim Serienfelge  sp Serienspoiler  px Endrohre
     ------------------------------------------------------------------ */
  var FORM = {
    spurt: { // aufrechter Kompakter mit breiter C-Säule
      fo: .85, hn: .82, nd: .07, nl: .12, hc: 1, zw: .82, zf: .16, zr: -1.56, zd: -1.95, dk: .99, bt: .98, rd: .07, sm: .05,
      ft: .87, fl: .4, rt: .92, rl: .25, ny: .1, sq: .75, hip: .006, rw: .6, cp: -1.2, cs: .18, bp: -.32,
      lh: .7, hp: [[.4,-.085],[.4,.06],[.46,.078],[.9,.075],[.9,-.07],[.8,-.09]], li: [[.52,-.003,.062],[.7,0,.056]], hs: .2,
      gr: { t: "slot", w: .37, h: .1, n: 3 }, mo: [[[-.72,.225],[-.7,.33],[.7,.33],[.72,.225]]], fg: [.6,.28,.034], trim: 1,
      th: .8, tp: [[.56,-.13],[.55,.08],[.86,.09],[.86,-.11]], tk: "stack", rim: "st7", px: [[.5,.028],[.44,.028]] },
    cibo: { // flacher Dreitürer, langes Glasheck
      fo: .86, hn: .7, nd: .09, nl: .14, hc: .9, zw: .98, zf: .22, zr: -1.0, zd: -1.97, dk: .96, bt: .9, rd: .04,
      ft: .85, fl: .5, rt: .9, rl: .3, ny: .15, sq: .6, hip: .01, rw: .58, cp: -1.22, cs: .5, bp: -.3,
      lh: .6, hp: [[.36,-.03],[.37,.028],[.62,.045],[.9,.06],[.9,-.02],[.62,-.045]], li: [[.48,0,.034],[.62,.004,.034]], hs: .3,
      gr: { t: "slim", w: .33, h: .045 }, mo: [[[-.44,.22],[-.4,.33],[.4,.33],[.44,.22]],[[.54,.24],[.54,.31],[.7,.31],[.72,.25]]],
      th: .8, tp: [[.34,-.06],[.36,.05],[.9,.06],[.9,-.05]], tk: "band", rim: "sp6", px: [[.5,.03]] },
    lionet: { // kleiner runder Franzosentyp, große Mandelaugen
      fo: .77, hn: .77, nd: .17, nl: .3, hc: .98, zw: .9, zf: .17, zr: -1.28, zd: -1.8, dk: .98, bt: .99, rd: .05, sm: .07,
      ft: .76, fl: .62, rt: .86, rl: .4, ny: .22, sq: .15, hip: .022, fb: [.015,.03], rw: .55, cp: -1.08, cs: -.35, bp: -.28,
      lh: .67, hp: [[.36,-.06],[.44,.02],[.66,.12],[.92,.17],[.92,.07],[.72,-.03],[.5,-.085]], li: [[.5,-.018,.05],[.66,.05,.046]], hs: .42,
      gr: null, mo: [[[-.6,.27],[-.5,.4],[0,.43],[.5,.4],[.6,.27],[.4,.2],[-.4,.2]]], fg: [.68,.27,.036],
      th: .84, tp: [[.52,-.03],[.56,.1],[.88,.14],[.88,-.1],[.7,-.1]], tk: "oval", rim: "sp5", px: [[.46,.034]] },
    nion: { // rundlicher Viertürer mit weit vorn stehender Kabine
      fo: .88, hn: .74, nd: .17, nl: .34, hc: .96, zw: 1.14, zf: .36, zr: -.86, zd: -1.5, dk: 1.01, bt: .96, rd: .06,
      ft: .78, fl: .6, rt: .82, rl: .5, ny: .2, sq: .1, hip: .014, rw: .55, cp: -1.12, cs: -.1, bp: -.12,
      lh: .62, hp: "o", li: [[.62,0,.085]], ho: [.62,0,.15,.095], hs: 0,
      gr: { t: "slim", w: .24, h: .03 }, mo: [[[-.6,.25],[-.5,.36],[.5,.36],[.6,.25],[.4,.21],[-.4,.21]]], fg: [.7,.27,.03],
      th: .84, tp: [[.5,-.06],[.52,.07],[.88,.09],[.88,-.06]], tk: "block", rim: "sp5", px: [[.5,.028]] },
    motte: { // kleiner Roadster mit Stoffdach und Klappaugen
      fo: .82, hn: .67, nd: .15, nl: .28, hc: .85, zw: .43, zf: 0, zr: -.5, zd: -.98, dk: .86, bt: .84, rd: .05,
      ft: .74, fl: .7, rt: .8, rl: .5, ny: .22, sq: .1, hip: .03, fb: [.012,.028], rw: .5, cp: -.62, cs: 0, bp: -.4, soft: 1,
      lh: .55, mo: [[[-.44,.3],[-.32,.39],[.32,.39],[.44,.3],[.32,.22],[-.32,.22]]], mk: [.64,.42,.11,.05],
      th: .68, tp: [[.46,-.06],[.48,.06],[.86,.065],[.86,-.05]], tk: "round", rim: "st7", px: [[.44,.032]] },
    selene: { // kurze Keilhaube, hohes Heck, stehende Pfeilaugen
      fo: .93, hn: .68, nd: .14, nl: .16, hc: .93, zw: 1, zf: .12, zr: -.78, zd: -1.88, dk: 1.03, bt: .97, rd: .03,
      ft: .74, fl: .66, rt: .86, rl: .35, ny: .26, sq: .8, hip: .034, rw: .53, cp: -1.05, cs: .45, bp: -.34,
      lh: .56, hp: [[.5,-.09],[.47,-.02],[.66,.1],[.92,.2],[.92,.08],[.72,-.05]], li: [[.57,-.03,.042],[.68,.035,.036]], hs: .46,
      gr: null, mo: [[[-.5,.2],[-.34,.42],[.34,.42],[.5,.2]],[[.58,.21],[.6,.3],[.76,.34],[.76,.23]]],
      th: .86, tp: [[.6,-.1],[.5,.05],[.58,.1],[.88,.13],[.88,-.02]], tk: "tri", rim: "bl5", sp: 2, px: [[.5,.036]] },
    levant: { // kantiger Stufenheck-Sportler, geteilter Grill
      fo: .9, hn: .79, nd: .06, nl: .09, hc: .98, zw: .9, zf: .17, zr: -.94, zd: -1.5, dk: 1.06, bt: .98, rd: .05, sm: .07,
      ft: .9, fl: .34, rt: .93, rl: .22, ny: .09, sq: 1, hip: .006, fb: [.02,.02], rw: .57, cp: -1.2, cs: .25, bp: -.12,
      lh: .68, hp: [[.4,-.07],[.37,.05],[.9,.075],[.9,-.05],[.66,-.075]], li: [[.5,-.004,.05],[.65,.004,.05]], hs: .3,
      gr: { t: "split", w: .34, h: .11 }, mo: [[[-.5,.19],[-.46,.4],[.46,.4],[.5,.19]],[[.58,.2],[.57,.36],[.74,.34],[.75,.22]]], cool: [.42,.22,.12],
      th: .86, tp: [[.4,-.07],[.42,.08],[.9,.09],[.9,-.07]], tk: "block", rim: "sp10", sp: 4, px: [[.5,.045]] },
    zett: { // glatter Premium-Dreitürer mit Bogendach
      fo: .86, hn: .81, nd: .1, nl: .18, hc: .99, zw: .84, zf: .13, zr: -1.45, zd: -1.93, dk: 1, bt: 1, rd: .07, sm: .06,
      ft: .84, fl: .46, rt: .87, rl: .36, ny: .12, sq: .45, hip: .008, fb: [.014,.014], rw: .57, cp: -1.22, cs: -.28, bp: -.3,
      lh: .69, hp: [[.44,-.09],[.42,.055],[.6,.08],[.9,.1],[.9,-.03],[.76,-.09]], li: [[.54,-.006,.062],[.72,.014,.044]], hs: .26,
      gr: { t: "frame", w: .34, h: .13 }, mo: [[[-.46,.23],[-.44,.35],[.44,.35],[.46,.23]],[[.54,.23],[.54,.34],[.74,.33],[.76,.25]]],
      th: .84, tp: [[.62,-.15],[.6,.1],[.88,.11],[.88,-.13]], tk: "stack", rim: "sp9", px: [[.5,.032],[.43,.032]] },
    tyrann: { // bauchiges Coupé mit Kiemen im Kotflügel
      fo: .93, hn: .72, nd: .13, nl: .22, hc: .94, zw: .92, zf: .02, zr: -.72, zd: -1.86, dk: 1, bt: .96, rd: .03,
      ft: .78, fl: .6, rt: .85, rl: .4, ny: .19, sq: .4, hip: .034, fb: [.024,.03], rw: .52, cp: -1.02, cs: .55, bp: -.36, vent: 1,
      lh: .61, hp: [[.42,-.065],[.4,.01],[.56,.065],[.9,.1],[.9,-.005],[.66,-.07]], li: [[.51,-.006,.048],[.65,.012,.048],[.77,.03,.03]], hs: .36,
      gr: null, mo: [[[-.5,.2],[-.44,.41],[.44,.41],[.5,.2]],[[.58,.24],[.6,.33],[.74,.32],[.74,.25]]],
      th: .82, tp: [[.46,-.05],[.5,.07],[.9,.09],[.9,-.05]], tk: "oval", rim: "bl5", sp: 2, px: [[.42,.038],[.51,.038]] },
    vektor: { // schlichter Viertürer mit Chromgrill
      fo: .92, hn: .77, nd: .09, nl: .16, hc: .97, zw: .98, zf: .22, zr: -.92, zd: -1.56, dk: 1.03, bt: .97, rd: .06,
      ft: .86, fl: .42, rt: .9, rl: .28, ny: .13, sq: .55, hip: .006, rw: .56, cp: -1.18, cs: .1, bp: -.12,
      lh: .67, hp: [[.36,-.045],[.33,.035],[.6,.06],[.92,.08],[.92,-.02],[.66,-.065]], li: [[.47,-.002,.042],[.62,.004,.048]], hs: .32,
      gr: { t: "wing", w: .27, h: .1 }, mo: [[[-.52,.21],[-.46,.35],[.46,.35],[.52,.21]]], fg: [.66,.27,.036],
      th: .86, tp: [[.54,-.08],[.5,.06],[.9,.08],[.9,-.06]], tk: "tri", rim: "sp9", px: [[.48,.04]] },
    raska: { // kräftiges Coupé, dreieckige Augen mit drei Linsen
      fo: .9, hn: .74, nd: .1, nl: .18, hc: .96, zw: .98, zf: .1, zr: -.84, zd: -1.92, dk: 1.03, bt: .98, rd: .03,
      ft: .8, fl: .52, rt: .88, rl: .34, ny: .18, sq: .7, hip: .018, fb: [.014,.02], rw: .54, cp: -1.12, cs: .5, bp: -.34,
      lh: .63, hp: [[.36,-.055],[.34,.012],[.9,.105],[.9,.02],[.7,-.06]], li: [[.45,-.012,.038],[.57,.004,.042],[.7,.024,.038]], hs: .34,
      gr: { t: "slot", w: .31, h: .08, n: 2 }, mo: [[[-.56,.2],[-.5,.36],[.5,.36],[.56,.2]]], fg: [.67,.29,.036],
      th: .84, tp: [[.46,-.03],[.5,.08],[.9,.1],[.9,-.07],[.66,-.07]], tk: "tri", rim: "bl5", sp: 2, px: [[.5,.042]] },
    kite: { // lange flache Haube, Fließheck, Klappaugen
      fo: .92, hn: .67, nd: .05, nl: .07, hc: .88, zw: .7, zf: 0, zr: -.62, zd: -1.86, dk: .95, bt: .9, rd: .03, sm: .07,
      ft: .88, fl: .4, rt: .9, rl: .28, ny: .13, sq: .9, hip: .014, fb: [.012,.018], rw: .53, cp: -.98, cs: .6, bp: -.42,
      lh: .56, slots: 1, mk: [.66,.555,.17,.036], mo: [[[-.5,.23],[-.46,.35],[.46,.35],[.5,.23]]], fg: [.62,.29,.03],
      th: .8, tp: [[.32,-.05],[.33,.055],[.92,.06],[.92,-.045]], tk: "band", rim: "st7", px: [[.5,.034]] },
    tegra: { // geducktes Coupé mit vier einzelnen Rundlampen
      fo: .89, hn: .67, nd: .08, nl: .12, hc: .89, zw: .9, zf: .07, zr: -.76, zd: -1.9, dk: .98, bt: .91, rd: .03,
      ft: .84, fl: .5, rt: .9, rl: .3, ny: .16, sq: .75, hip: .012, fb: [.01,.014], rw: .53, cp: -1.04, cs: .55, bp: -.34,
      lh: .57, hp: "c", li: [[.46,0,.052],[.64,.008,.058]], hs: 0,
      gr: null, mo: [[[-.5,.21],[-.46,.36],[.46,.36],[.5,.21]],[[.56,.22],[.57,.31],[.72,.3],[.73,.23]]],
      th: .82, tp: [[.36,-.055],[.38,.055],[.92,.07],[.92,-.05]], tk: "band", rim: "sp5", sp: 3, px: [[.49,.042]] },
    boxer: { // Allradlimousine, runde Augen, Hutze, breite Radläufe
      fo: .9, hn: .8, nd: .12, nl: .22, hc: .98, zw: .94, zf: .2, zr: -.92, zd: -1.46, dk: 1.05, bt: .98, rd: .05,
      ft: .8, fl: .52, rt: .88, rl: .34, ny: .16, sq: .5, hip: .008, fb: [.051,.046], rw: .59, cp: -1.23, cs: .15, bp: -.12,
      lh: .67, hp: "o", ho: [.63,.005,.135,.112], li: [[.6,.005,.076]], hs: 0,
      gr: { t: "wing", w: .29, h: .09 }, mo: [[[-.42,.2],[-.38,.37],[.38,.37],[.42,.2]]], fg: [.62,.29,.078], cool: [.34,.22,.1],
      th: .86, tp: [[.5,-.08],[.52,.09],[.9,.1],[.9,-.07]], tk: "stack", rim: "sp10", sp: 4, px: [[.48,.05]] },
    umbra: { // weiches Coupé mit durchgehendem Leuchtband
      fo: .91, hn: .68, nd: .17, nl: .32, hc: .91, zw: .88, zf: -.02, zr: -.7, zd: -1.84, dk: .99, bt: .93, rd: .04,
      ft: .74, fl: .72, rt: .8, rl: .5, ny: .23, sq: 0, hip: .036, fb: [.02,.036], rw: .5, cp: -.96, cs: .5, bp: -.38,
      lh: .56, hp: [[.42,-.045],[.46,.02],[.62,.065],[.92,.085],[.92,.01],[.68,-.055]], li: [[.53,-.002,.04],[.66,.012,.044]], hs: .34,
      gr: null, mo: [[[-.62,.3],[-.44,.41],[.44,.41],[.62,.3],[.46,.21],[-.46,.21]]], fg: [.7,.25,.028],
      th: .8, tp: [[0,-.045],[0,.05],[.6,.07],[.92,.07],[.92,-.05],[.6,-.06]], tk: "band", rim: "bl5", sp: 3, px: [[.48,.04]] },
    sol: { // Roadster mit langer Haube und messerscharfer Kante
      fo: .82, hn: .69, nd: .11, nl: .16, hc: .89, zw: .34, zf: -.06, zr: -.56, zd: -1.06, dk: .93, bt: .89, rd: .05,
      ft: .8, fl: .54, rt: .87, rl: .34, ny: .2, sq: .9, hip: .02, fb: [.014,.022], rw: .52, cp: -.68, cs: 0, bp: -.46, soft: 1,
      lh: .59, hp: [[.42,-.06],[.44,.005],[.66,.07],[.92,.13],[.92,.05],[.74,-.03]], li: [[.53,-.014,.036],[.65,.018,.038]], hs: .42,
      gr: null, mo: [[[-.54,.21],[-.42,.4],[.42,.4],[.54,.21]],[[.62,.23],[.62,.3],[.76,.32],[.76,.25]]],
      th: .77, tp: [[.5,-.065],[.5,.06],[.9,.08],[.9,-.05]], tk: "round", rim: "sp5", px: [[.47,.042],[-.47,.042]] },
    kreisel: { // niedriger Wankelsportler, fließende Backen, Klappaugen
      fo: .88, hn: .65, nd: .15, nl: .26, hc: .84, zw: .59, zf: -.1, zr: -.59, zd: -1.78, dk: .9, bt: .84, rd: .05, sm: .11,
      ft: .74, fl: .72, rt: .8, rl: .52, ny: .24, sq: 0, hip: .05, fb: [.041,.057], rw: .49, cp: -.88, cs: .35, bp: -.44, vent: 2,
      lh: .52, mo: [[[-.4,.21],[-.42,.34],[-.3,.39],[.3,.39],[.42,.34],[.4,.21]],[[.52,.24],[.52,.35],[.72,.33],[.74,.26]]], mk: [.63,.43,.13,.034],
      th: .74, tp: [[0,-.05],[0,.05],[.5,.055],[.92,.05],[.92,-.04],[.5,-.05]], tk: "dark3", rim: "sp5", sp: 3, px: [[.46,.05]] },
    zephyr: { // kurze Überhänge, Kuppeldach, stehende Augen
      fo: .79, hn: .75, nd: .12, nl: .2, hc: .93, zw: .66, zf: -.14, zr: -.66, zd: -1.88, dk: .99, bt: .95, rd: .035, sm: .11,
      ft: .8, fl: .54, rt: .86, rl: .36, ny: .19, sq: .65, hip: .03, fb: [.03,.044], rw: .54, cp: -.94, cs: .55, bp: -.44,
      lh: .62, hp: [[.55,-.11],[.52,-.02],[.6,.09],[.92,.18],[.92,.04],[.76,-.08]], li: [[.62,-.03,.05],[.7,.05,.042]], hs: .36,
      gr: null, mo: [[[-.46,.19],[-.42,.45],[.42,.45],[.46,.19]]], fg: [.66,.27,.03],
      th: .82, tp: [[.6,-.12],[.54,.02],[.6,.1],[.9,.12],[.9,-.04]], tk: "tri", rim: "sp5w", px: [[.5,.05],[-.5,.05]] },
    aeon: { // langer runder Gran Turismo, drei Linsen, vier runde Heckleuchten
      fo: .94, hn: .71, nd: .15, nl: .26, hc: .9, zw: .8, zf: -.04, zr: -.63, zd: -1.88, dk: .99, bt: .91, rd: .04, sm: .11,
      ft: .77, fl: .68, rt: .84, rl: .46, ny: .2, sq: .05, hip: .038, fb: [.036,.061], rw: .535, cp: -.92, cs: .5, bp: -.44, vent: 2,
      lh: .58, hp: [[.4,-.06],[.44,.045],[.64,.085],[.92,.1],[.92,-.01],[.7,-.07]], li: [[.51,-.004,.044],[.63,.006,.042],[.75,.018,.036]], hs: .34,
      gr: null, mo: [[[-.42,.2],[-.4,.42],[.4,.42],[.42,.2]],[[.5,.21],[.5,.38],[.72,.35],[.74,.23]]], cool: [.36,.22,.12],
      th: .81, tp: "none", tk: "quad", tq: [[.321,.041],[.433,.051],[.56,.055],[.687,.05]], rim: "sp5w", sp: 4, px: [[.46,.058]] },
    kuro: { // kantiges Allradcoupé, vier Ringe am Heck
      fo: .93, hn: .79, nd: .05, nl: .08, hc: .95, zw: .86, zf: .06, zr: -.89, zd: -1.55, dk: 1.05, bt: .96, rd: .05, sm: .07,
      ft: .92, fl: .32, rt: .94, rl: .2, ny: .1, sq: 1, hip: .01, fb: [.036,.056], rw: .575, cp: -1.17, cs: .3, bp: -.4,
      lh: .68, hp: [[.36,-.045],[.38,.045],[.92,.07],[.92,-.02],[.68,-.06]], li: [[.49,0,.044],[.64,.006,.046]], hs: .28,
      gr: { t: "slot", w: .32, h: .07, n: 2 }, mo: [[[-.6,.19],[-.54,.43],[.54,.43],[.6,.19]]], cool: [.5,.22,.13], fg: [.7,.3,.03],
      th: .85, tp: "none", tk: "quad", tq: [[.446,.066],[.647,.095]], rim: "sp6", sp: 5, px: [[.5,.06]] },
  };
  /* Fahrzeuge nur für den Verkehr in Tokio */
  var TRAFFIC = [
    ["taxi", "Taxi", { L: 4.4, W: 1.69, H: 1.52, wb: 2.75, wr: .32, dr: 4, t: "sedan", fo: .78, hn: .85, nd: .07, nl: .1, hc: 1.02, zw: 1, zf: .42, zr: -1.12, zd: -1.6, dk: 1.05, bt: 1, rd: .05, sm: .06, ft: .92, fl: .3, rt: .94, rl: .2, ny: .07, sq: .9, hip: 0, rw: .64, cp: -1.3, cs: .1, bp: -.12, lh: .72, hp: [[.4,-.07],[.4,.06],[.9,.07],[.9,-.06]], li: [[.52,0,.05],[.68,0,.05]], hs: .15, gr: { t: "frame", w: .34, h: .12 }, mo: [[[-.5,.24],[-.46,.34],[.46,.34],[.5,.24]]], th: .85, tp: [[.5,-.07],[.5,.07],[.9,.07],[.9,-.07]], tk: "block", rim: "st7", px: [[.5,.024]], roof: "taxi" }],
    ["kei", "Kastenwagen", { L: 3.39, W: 1.47, H: 1.88, wb: 2.43, wr: .28, dr: 4, t: "hatch", fo: .48, hn: 1.02, nd: .12, nl: .1, hc: 1.12, zw: 1.42, zf: 1.02, zr: -1.52, zd: -1.62, dk: 1.05, bt: 1.08, rd: .05, sm: .04, ft: .94, fl: .2, rt: .96, rl: .1, ny: .05, sq: 1, hip: 0, rw: .62, cp: -1.35, cs: 0, bp: .2, lh: .8, hp: [[.42,-.08],[.42,.07],[.8,.07],[.8,-.08]], li: [[.56,0,.055]], hs: .08, gr: { t: "slim", w: .3, h: .04 }, mo: [[[-.42,.26],[-.4,.36],[.4,.36],[.42,.26]]], th: .82, tp: [[.6,-.16],[.6,.16],[.78,.16],[.78,-.16]], tk: "stack", rim: "st7", px: [[.4,.02]] }],
    ["minivan", "Familienbus", { L: 4.69, W: 1.7, H: 1.83, wb: 2.85, wr: .33, dr: 4, t: "hatch", fo: .92, hn: .98, nd: .1, nl: .16, hc: 1.1, zw: 1.52, zf: .86, zr: -2.08, zd: -2.26, dk: 1.08, bt: 1.08, rd: .06, sm: .05, ft: .88, fl: .36, rt: .94, rl: .18, ny: .1, sq: .8, hip: 0, rw: .66, cp: -1.98, cs: 0, bp: .1, lh: .8, hp: [[.4,-.07],[.4,.06],[.92,.09],[.92,-.05]], li: [[.52,0,.05],[.67,0,.045]], hs: .26, gr: { t: "slot", w: .36, h: .12, n: 3 }, mo: [[[-.52,.24],[-.48,.36],[.48,.36],[.52,.24]]], th: .98, tp: [[.66,-.2],[.66,.2],[.88,.2],[.88,-.18]], tk: "stack", rim: "sp9", px: [[.5,.026]] }],
  ];
  // Modellabhängige Dachbögen, Glasflächen und Schulterlinien (Meter).
  const konturen = {
    spurt:  {zr:-1.45,zd:-1.91,cp:-1.19,cs:.27,rw:.624,fb:[.016,.021]},
    cibo:   {zr:-1.18,zd:-1.94,cp:-1.34,cs:.52,bt:.86,fb:[.014,.019]},
    lionet: {zf:.26,zr:-1.19,cp:-1.15,cs:.08,ft:.79,fb:[.021,.03]},
    nion:   {zw:1.19,zf:.41,zr:-.79,cp:-1.08,fb:[.012,.018]},
    motte:  {zf:.015,zr:-.53,zd:-.89,cp:-.56,rw:.514,fb:[.022,.03]},
    selene: {zw:1.06,zd:-1.99,cp:-1.18,cs:.72,fb:[.02,.034]},
    levant: {zf:.23,zr:-.93,zd:-1.49,cp:-1.18,sq:.86,fb:[.018,.027]},
    zett:   {zr:-1.36,zd:-1.95,cp:-1.24,cs:.19,fb:[.017,.026]},
    tyrann: {zw:.88,zf:-.04,zr:-.65,zd:-1.91,rw:.51,fb:[.024,.043]},
    vektor: {zf:.27,zr:-.95,cp:-1.21,zd:-1.49,fb:[.014,.018]},
    raska:  {zf:.14,zr:-.93,zd:-2.02,cp:-1.24,cs:.63,fb:[.019,.025]},
    kite:   {zw:.66,zf:-.06,zr:-.71,zd:-1.94,cp:-1.15,cs:.72,fb:[.02,.03]},
    tegra:  {zf:.14,zr:-.86,zd:-1.94,cp:-1.18,cs:.58,fb:[.014,.024]},
    umbra:  {zf:-.03,zr:-.64,cp:-.9,cs:.62,fb:[.027,.049]},
    sol:    {fo:.79,zw:.385,zr:-.64,zd:-1.09,rw:.535,fb:[.022,.032]},
    zephyr: {fo:.81,zw:.71,zf:-.08,zr:-.59,zd:-1.96,cp:-.92,cs:.78,fb:[.033,.056]},
  };
  for (const [id,form] of Object.entries(konturen)) Object.assign(FORM[id],form);
  // Modellierung in Metern. Frontüberhang, Dachansatz vorn/hinten,
  // Fensterende, Dachbreite, Schulter vorn/hinten und Höhe der Haubensicke.
  const proportionen = {
    spurt:  [4.15,1.735,1.44,2.51,.865,.22,-1.39,-1.13,.636,.014,.021,.009],
    cibo:   [4.18,1.695,1.375,2.62,.83,.21,-1.17,-1.43,.585,.011,.016,.006],
    lionet: [3.835,1.67,1.425,2.445,.79,.29,-1.12,-1.08,.56,.024,.036,.022],
    nion:   [4.39,1.71,1.42,2.665,.88,.39,-.77,-1.13,.584,.011,.015,.013],
    motte:  [3.975,1.675,1.23,2.265,.775,.0,-.55,-.56,.503,.023,.032,.004],
    selene: [4.335,1.735,1.315,2.60,.91,.095,-.76,-1.24,.525,.021,.042,.026],
    levant: [4.48,1.695,1.435,2.60,.93,.24,-.94,-1.17,.604,.015,.021,.012],
    zett:   [4.15,1.735,1.425,2.513,.865,.21,-1.29,-1.26,.603,.018,.028,.012],
    tyrann: [4.395,1.76,1.33,2.53,.975,-.02,-.67,-1.09,.523,.024,.045,.02],
    vektor: [4.51,1.71,1.41,2.535,.95,.27,-.92,-1.20,.606,.013,.017,.011],
    raska:  [4.375,1.725,1.395,2.57,.93,.17,-.87,-1.26,.56,.018,.028,.016],
    kite:   [4.52,1.69,1.29,2.475,.92,-.065,-.77,-1.22,.542,.018,.029,.005],
    tegra:  [4.38,1.695,1.32,2.57,.935,.15,-.88,-1.23,.56,.013,.022,.009],
    boxer:  [4.405,1.73,1.435,2.525,.92,.235,-.96,-1.16,.592,.039,.043,.012],
    umbra:  [4.375,1.745,1.285,2.51,.955,-.04,-.615,-.965,.513,.03,.052,.021],
    sol:    [4.135,1.75,1.285,2.40,.8,-.165,-.675,-.688,.54,.021,.033,.021],
    kreisel:[4.285,1.76,1.23,2.425,.885,-.125,-.635,-.94,.496,.047,.063,.003],
    zephyr: [4.31,1.815,1.32,2.65,.805,-.1,-.60,-.935,.518,.037,.065,.022],
    aeon:   [4.52,1.81,1.275,2.55,.95,-.06,-.72,-.99,.53,.038,.068,.008],
    kuro:   [4.60,1.785,1.36,2.665,.93,.105,-.90,-1.18,.586,.039,.059,.023]
  };
  for (const [id,[L,W,H,wb,fo,zf,zr,cp,rw,front,rear,ridge]] of Object.entries(proportionen))
    Object.assign(FORM[id],{L,W,H,wb,fo,zf,zr,cp,rw,fb:[front,rear],ridge});
  Object.assign(FORM.spurt,{bp:-.36,cs:.18,ft:.884,ny:.084,lh:.695,li:[[.51,0,.052],[.695,.002,.071]],trim:1});
  Object.assign(FORM.cibo,{bp:-.39,cs:.45,zw:1.04,zd:-1.95,lh:.624,hp:[[.32,-.035],[.36,.043],[.63,.068],[.94,.068],[.91,-.028],[.61,-.054]]});
  Object.assign(FORM.lionet,{zw:1.12,ny:.196,cs:.35,fl:.56});
  Object.assign(FORM.nion,{zw:1.21,zd:-1.51,sm:.14,ny:.17});
  Object.assign(FORM.motte,{zw:.615,zd:-.965,sm:.064,hip:.027});
  Object.assign(FORM.selene,{zw:1.09,bt:.966,dk:1.07,cs:.88,ft:.77});
  Object.assign(FORM.levant,{zw:.955,zd:-1.45,sm:.052,ft:.886});
  Object.assign(FORM.zett,{zw:.94,zd:-1.92,cs:.245,rt:.884,sm:.112});
  Object.assign(FORM.tyrann,{cs:.77,zd:-1.86,hip:.042,fl:.63});
  Object.assign(FORM.vektor,{zw:.97,rt:.908,sm:.081,ny:.14});
  Object.assign(FORM.raska,{zw:1.075,cs:.85,zd:-1.975,dk:1.055});
  Object.assign(FORM.kite,{zw:.675,zd:-1.953,cs:.82,sm:.059,ft:.866});
  Object.assign(FORM.tegra,{zw:.943,cs:.63,zd:-1.87,ft:.85,ny:.147});
  Object.assign(FORM.boxer,{zw:.975,zd:-1.49,sm:.072,scoop:1,hip:.022});
  Object.assign(FORM.umbra,{zw:.97,zd:-1.83,cs:.78,sm:.145,hip:.046});
  Object.assign(FORM.sol,{zw:.43,zd:-1.088,sm:.056,ft:.823,ny:.153});
  Object.assign(FORM.kreisel,{zw:.685,zd:-1.765,cs:.74,sm:.146,hip:.05});
  Object.assign(FORM.zephyr,{zw:.755,zd:-1.97,cs:.91,sm:.123,hip:.046});
  Object.assign(FORM.aeon,{zw:.79,zd:-1.835,cs:.74,sm:.14,hip:.053});
  Object.assign(FORM.kuro,{zw:.863,zd:-1.54,sm:.053,cs:.24,ny:.088});
  for (let s of vi) Object.assign(s.b, FORM[s.id] || {});
  for (let [s, t, e] of TRAFFIC) ze[s] = { ...Ne(s, "", t, "R", 2, 2, 2, 0, 999, e), nur: 1 };
  /* Serienfelgen */
  var STOCKRIM = {
    st7: { n: 7, w: .07, t: .05 },
    sp5: { n: 5, w: .062, t: .045 },
    sp5w: { n: 5, w: .069, t: .054, dish: .042 },
    sp6: { n: 6, w: .055, t: .04, dish: .035 },
    sp9: { n: 9, w: .045, t: .04 },
    sp10: { n: 10, w: .034, t: .03, dish: .05 },
    bl5: { n: 5, w: .13, t: .05, tw: .22 },
  };
  /* Ecken runden: Leuchten und Öffnungen wirken gegossen statt geschnitten */
  var glatt = (P, r = .022) => {
    let o = [], n = P.length;
    for (let i = 0; i < n; i++) {
      let a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n],
        q = (p) => { let d = Math.hypot(p[0] - b[0], p[1] - b[1]) || 1, k = Math.min(r, d * .45) / d; return [b[0] + (p[0] - b[0]) * k, b[1] + (p[1] - b[1]) * k]; },
        u = q(a), v = q(c);
      for (let t = 0; t <= 1.001; t += .25) o.push([(1 - t) ** 2 * u[0] + 2 * t * (1 - t) * b[0] + t * t * v[0], (1 - t) ** 2 * u[1] + 2 * t * (1 - t) * b[1] + t * t * v[1]]);
    }
    return o;
  };
  var ellPfad = (x, y, a, b) => Array.from({ length: 25 }, (_, i) => [x + Math.cos(i * .2618) * a, y + Math.sin(i * .2618) * b]);
  /* Scheinwerfer eines Autos: Umriss (Mitte bis außen) in Metern */
  var lampForm = (r, T) =>
    r.hp === "o" ? ellPfad(r.ho[0], T + r.ho[1], r.ho[2], r.ho[3])
      : r.hp === "c" ? r.li.flatMap((a) => ellPfad(a[0], T + a[1], a[2] * 1.22, a[2] * 1.22))
      : glatt(r.hp.map((a) => [a[0], T + a[1]]));
  var aussen = (P) => { let a = P.filter((q) => q[0] > .84).map((q) => q[1]); return a.length ? [Math.min(...a), Math.max(...a)] : [-.05, .05]; };
  /* Grill, Lufteinlässe, Nebellampen und Zierteile der Serienfront. E = Zeichenfläche in Metern */
  var serienGrill = (E, r, T, d, g, x) => {
    let k = "#07090a", G = r.gr;
    if (r.slots) { x(E, 0, T + .012, .74, .03, .012, k); x(E, 0, T + .03, .74, .006, .003, "rgba(255,255,255,.18)"); }
    if (!G) return;
    let w = G.w, h = G.h / 2, y = T;
    if (G.t === "slim") { x(E, 0, y, 2 * w, 2 * h, h, k); g(E, [[-w + .03, y], [w - .03, y]], .006, "#39424a"); }
    if (G.t === "slot") {
      d(E, glatt([[-w, y - h], [-w, y + h], [w, y + h], [w, y - h]], .015), k);
      for (let i = 0; i < G.n; i++) { let q = y - h + (2 * h * (i + .5)) / G.n; g(E, [[-w + .01, q], [w - .01, q]], .009, "#2c343a"); g(E, [[-w + .01, q + .006], [w - .01, q + .006]], .003, "#66727a"); }
    }
    if (G.t === "split") for (let s of [1, -1]) {
      d(E, glatt([[s * .055, y - h], [s * .035, y + h], [s * w, y + h * .95], [s * (w - .03), y - h]], .018), k);
      for (let i = 0; i < 4; i++) g(E, [[s * .05, y - h + .02 + i * .025], [s * (w - .02), y - h + .02 + i * .025]], .005, "#333c42");
    }
    if (G.t === "frame") {
      d(E, glatt([[-w, y - h], [-w - .015, y + h], [w + .015, y + h], [w, y - h]], .025), "#b4bec4");
      d(E, glatt([[-w + .014, y - h + .013], [-w, y + h - .013], [w, y + h - .013], [w - .014, y - h + .013]], .018), k);
      for (let i = -9; i <= 9; i++) g(E, [[(i * w) / 10, y - h + .015], [(i * w) / 10, y + h - .015]], .006, "#3a444b");
    }
    if (G.t === "wing") {
      d(E, glatt([[-w * .72, y - h], [-w, y + h], [w, y + h], [w * .72, y - h]], .03), "#a9b4ba");
      d(E, glatt([[-w * .68, y - h + .014], [-w * .94, y + h - .014], [w * .94, y + h - .014], [w * .68, y - h + .014]], .022), k);
      for (let i = 1; i < 4; i++) g(E, [[-w * .85, y - h + (h * i) / 2], [w * .85, y - h + (h * i) / 2]], .005, "#333c42");
    }
  };
  var serienFront = (E, r, et, pt, at, g) => {
    for (let P of r.mo) {
      let Q = glatt(P, .03), m = P[0][0] > 0 ? [1, -1] : [1];
      for (let s of m) {
        let R = Q.map((q) => [s * q[0], q[1]]);
        g(E, [...R.map((q) => [q[0], q[1] - .006]), [R[0][0], R[0][1] - .006]], .016, "rgba(255,255,255,.10)");
        et(R, "w");
        g(E, [...R, R[0]], .012, "rgba(0,0,0,.55)");
      }
    }
    if (r.cool) pt(...r.cool);
    if (r.fg) at(...r.fg);
  };
  /* Rückleuchten der Serie. an = leuchtender Durchgang */
  var serienHeck = (E, r, s, I, ct, an, w) => {
    let rot = an ? "#ff1c14" : "#8d0c12", tief = an ? "#5e0502" : "#4a070b", gelb = an ? "#1a0600" : "#b4641c", klar = an ? "#120202" : "#d5dadd",
      pfad = (P) => { E.beginPath(); P.forEach((q, i) => (i ? E.lineTo(s * q[0], q[1]) : E.moveTo(s * q[0], q[1]))); E.closePath(); },
      kreis = (x, y, R, f) => { E.beginPath(); E.arc(s * x, y, R, 0, 7); E.fillStyle = f; E.fill(); },
      ring = (x, y, R, b, f) => { E.beginPath(); E.arc(s * x, y, R, 0, 7); E.lineWidth = b; E.strokeStyle = f; E.stroke(); },
      box = (a, b, c, d, f) => { E.fillStyle = f; E.fillRect(s > 0 ? a : -b, c, b - a, d - c); },
      linse = (x, y, R) => {
        let G = E.createRadialGradient(s * x, y, 0, s * x, y, R);
        G.addColorStop(0, an ? "#ff8a6a" : "#d8323a"); G.addColorStop(.6, rot); G.addColorStop(1, tief);
        kreis(x, y, R, G);
        for (let j=1; j<=4; j++) ring(x,y,R*j/5,.002,an ? "#ff402880" : "#40050b80");
        if (!an) {
          E.strokeStyle="#fff6"; E.lineWidth=.004; E.beginPath();
          E.arc(s*x,y,R*.89,.64,2.52); E.stroke();
        }
      };
    if (r.tk === "quad") {
      if (r.tg) { pfad(glatt(r.tg.map((q) => [q[0], I + q[1]]))); E.fillStyle = an ? "#000" : "#15171a"; E.fill(); }
      for (let [x, R, fa] of r.tq) { if (fa) { kreis(x, I, R, an ? "#120400" : fa); ring(x, I, R * .96, .005, an ? "#000" : "#e8ecee90"); an || kreis(x, I, R * .4, "#ffffff40"); continue; } kreis(x, I, R * 1.12, an ? "#000" : "#0a0b0c"); linse(x, I, R * .96); ring(x, I, R * .62, .006, an ? "#ff7a60" : "#5c060a"); kreis(x, I, R * .3, an ? "#ffb09a" : "#a8242a"); an || ring(x, I, R * 1.08, .005, "rgba(255,255,255,.28)"); }
      return;
    }
    let xs = ct.map((q) => q[0]), ys = ct.map((q) => q[1]), a = Math.min(...xs), b = Math.min(.86, Math.max(...xs)), c = Math.min(...ys), d = Math.max(...ys), h = d - c, B = b - a;
    E.save(); pfad(ct); E.clip();
    if (r.tk === "round" || r.tk === "dark3") {
      box(a - .1, 1.1, c, d, an ? "#0a0000" : "#120809");
      if (r.tk === "round") { linse(a + B * .27, I, h * .42); linse(a + B * .74, I, h * .38); an || kreis(a + B * .74, I, h * .15, gelb); }
      else {
        for (let x of [.415,.553,.691]) {
          linse(x,I,.047);
          ring(x,I,.038,.006,an ? "#ff5944" : "#df2631");
          kreis(x,I,.018,an ? "#4c0804" : "#210911");
        }
        box(.77,.85,I-.022,I+.022,gelb);
      }
    } else {
      box(a - .1, 1.1, c - .1, d + .1, rot);
      if (r.tk === "block") { box(a - .1, a + B * .42, c - .1, c + h * .42, klar); box(a + B * .42, 1.1, c - .1, c + h * .42, gelb); }
      if (r.tk === "band") { box(a - .1, 1.1, I - .006, I + .006, tief); box(a + B * .55, a + B * .78, c - .1, I - .006, gelb); if (a > .1) box(a, a + B * .22, c - .1, I - .006, klar); }
      if (r.tk === "stack") { box(a - .1, 1.1, c + h * .42, c + h * .64, gelb); box(a - .1, 1.1, c + h * .28, c + h * .42, klar); linse(a + B * .5, d - h * .2, h * .16); }
      if (r.tk === "tri") { linse(a + B * .62, I + h * .12, h * .24); an || kreis(a + B * .42, I - h * .12, h * .13, klar); an || kreis(a + B * .72, I - h * .26, h * .12, gelb); }
      if (r.tk === "drei") for (let [k, f] of [[.3, 0], [.56, 0], [.8, 1]]) { linse(a + B * k, I + h * .06, h * .27); an || !f || kreis(a + B * k, I + h * .06, h * .14, klar); }
      if (r.tk === "oval") { linse(a + B * .3, I, h * .27); linse(a + B * .7, I + h * .06, h * .29); an || kreis(a + B * .7, I + h * .06, h * .13, gelb); }
      if (!an) { let G = E.createLinearGradient(0, d, 0, c); G.addColorStop(0, "rgba(255,255,255,.34)"); G.addColorStop(.25, "rgba(255,255,255,.05)"); G.addColorStop(1, "rgba(0,0,0,.32)"); E.fillStyle = G; E.fillRect(-1.05, c - .1, 2.1, h + .2); }
    }
    E.restore();
    if (!an) { pfad(ct); E.lineWidth = .009; E.strokeStyle = "rgba(0,0,0,.75)"; E.stroke(); }
  };
  /* Flankendetails: Stoßleiste, Kiemen, Lichtkante, Stoffdach */
  var flanke = (E, r, n, Ra, vF, hF, g, x) => {
    let a = hF + Ra + .04, b = vF - Ra - .04, m = (a + b) / 2;
    if (r.sq >= .55) { let k = (o) => Array.from({ length: 13 }, (_, i) => { let z = gt(-n.Lh + .25, n.Lh - .35, i / 12); return [z, n.belt(z) - .165 + o]; }); g(E, k(0), .012, "rgba(0,0,0,.16)"); g(E, k(.012), .008, "rgba(255,255,255,.12)"); }
    if (r.trim && !r.bau) { x(E, m, .43, b - a, .055, .012, "#15181b"); x(E, m, .452, b - a - .03, .008, .004, "rgba(255,255,255,.14)"); }
    if (r.vent === 1) for (let i = 0; i < 2; i++) g(E, [[b - .06 - i * .1, .6], [b - .1 - i * .1, .45]], .03, "#08090a");
    if (r.vent === 2) { let P = glatt([[a + .06, .42], [a + .02, .6], [a + .1, .63], [a + .17, .52]], .02); E.beginPath(); P.forEach((q, i) => (i ? E.lineTo(...q) : E.moveTo(...q))); E.closePath(); E.fillStyle = "#08090a"; E.fill(); }
    if (r.soft) { E.fillStyle = "#131518"; let z0 = r.zd - .1, z1 = r.zf - .05; E.beginPath(); E.moveTo(z0, n.belt(r.zd) + .015); E.lineTo(z0, 1.5); E.lineTo(z1, 1.5); E.lineTo(z1, n.belt(0) + .03); E.lineTo(r.zd + .1, n.belt(r.zd + .1) + .02); E.closePath(); E.fill(); }
  };

  function tokioSchild(E,id,y) {
    const zahl=String(1000+Math.abs(Bn(id))%9000);
    E.save(); E.translate(0,y); E.scale(.001,-.001);
    E.fillStyle="#101519"; E.fillRect(-177,-91,354,182);
    E.fillStyle=id==="kei" ? "#ffca22" : "#eef1dc"; E.fillRect(-165,-82,330,164);
    E.fillStyle="#123c30"; E.textAlign="center"; E.textBaseline="middle";
    E.font="bold 44px "+SCHRIFT; E.fillText("品川  3"+zahl.slice(0,2),0,-46,215);
    E.fillText("さ",-133,27);
    E.font="bold 98px sans-serif"; E.fillText(zahl.slice(0,2)+"-"+zahl.slice(2),18,29,239);
    for(let x of [-124,124]) { E.beginPath(); E.arc(x,-50,8,0,7); E.fill(); }
    E.restore();
  }
