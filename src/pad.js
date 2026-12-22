  /* ------------------------------------------------------------------
     Controller (Xbox und alles mit gleicher Belegung) über die Gamepad-Schnittstelle.
     Menüs laufen über dieselbe Navigation wie die Tastatur.
     ------------------------------------------------------------------ */
  var PAD = { an: !1, da: !1, ps: !1, st: 0, gas: 0, br: 0, hand: !1, nos: !1, alt: [], wdh: 0, rich: "", rt: 0, g: null };
  function padHolen() {
    let l = [];
    try { l = navigator.getGamepads ? [...navigator.getGamepads()] : []; } catch { return null; }
    l = l.filter((g) => g && g.connected && g.buttons.length >= 10 && g.axes.length >= 2);
    let druck = (g) => g.buttons.some((b) => b.pressed) || Math.hypot(g.axes[0], g.axes[1]) > .5;
    return l.find(druck) || l.find((g) => PAD.g && g.index === PAD.g.index) || l[0] || null;
  }
  /* Totzone, danach feinfühlig um die Mitte */
  function padAchse(v, tot, hoch) { let a = Math.abs(v || 0); return a < tot ? 0 : Math.sign(v) * Math.pow(Math.min(1, (a - tot) / (.96 - tot)), hoch); }
  function padBrumm(ms, stark, fein) {
    let v = PAD.an && PAD.g && PAD.g.vibrationActuator;
    if (!v || !v.playEffect) return;
    try { let p = v.playEffect("dual-rumble", { startDelay: 0, duration: ms, strongMagnitude: lt(stark, 0, 1), weakMagnitude: lt(fein, 0, 1) }); p && p.catch && p.catch(() => {}); } catch {}
  }
  function padSchritt(app, dt) {
    let g = padHolen(), P = PAD, inp = app.input;
    if (!g) {
      if (P.da) { let an = P.an; Object.assign(P, { an: !1, da: !1, g: null, st: 0, gas: 0, br: 0, hand: !1, nos: !1, alt: [], rich: "" }); app.geraet(); an && app.state === "race" && !app.paused && !app.R.done && app.pause(); }
      return;
    }
    P.g = g; P.da = !0; P.ps = /054c|playstation|dualsense|dualshock/i.test(g.id);
    let w = (i) => { let b = g.buttons[i]; return b ? Math.max(b.value || 0, b.pressed && !b.value ? 1 : 0) : 0; }, b = g.buttons.map((q, i) => w(i) > .45), neu = (i) => b[i] && !P.alt[i],
      ax = g.axes[0] || 0, ay = g.axes[1] || 0;
    if (!P.an) {
      if (!b.some((q, i) => q && !P.alt[i]) && Math.hypot(ax, ay) < .5) { P.alt = b; return; }
      P.an = !0; inp.pult(!0); app.geraet();
    }
    let frei = app.state === "race" && !app.paused && inp.active, menu = app.state === "menu" || app.state === "race",
      taste = (key, repeat = !1) => app.taste({ key, repeat, pad: 1, preventDefault() {} }),
      rich = b[14] ? "l" : b[15] ? "r" : b[12] ? "u" : b[13] ? "d" : Math.hypot(ax, ay) < .55 ? "" : Math.abs(ax) > Math.abs(ay) ? (ax < 0 ? "l" : "r") : ay < 0 ? "u" : "d";
    P.st = b[14] ? -1 : b[15] ? 1 : padAchse(ax, .12, 1.45);
    P.gas = w(7) < .06 ? 0 : Math.min(1, w(7) * 1.05); P.br = w(6) < .06 ? 0 : Math.min(1, w(6) * 1.05);
    P.hand = b[0]; P.nos = b[2] || b[1];
    if (frei) {
      let drag = app.R.mode === "drag";
      (neu(5) || (drag && neu(0))) && inp.pulse.push("up"); neu(4) && inp.pulse.push("down");
      drag && rich !== P.rich && (rich === "l" || rich === "r") && inp.pulse.push(rich);
      neu(3) && taste("c"); neu(8) && taste("r"); neu(11) && taste("h"); neu(9) && taste("Escape");
    } else if (menu) {
      let k = { l: "ArrowLeft", r: "ArrowRight", u: "ArrowUp", d: "ArrowDown" }[rich];
      if (rich !== P.rich) { P.wdh = .38; k && taste(k); } else if (k && (P.wdh -= dt) <= 0) { P.wdh = .11; taste(k, !0); }
      if (neu(9) && app.paused) app.back(); else if (neu(0) || neu(9)) taste("Enter"); else if (neu(1)) taste("Escape");
      else if (neu(4) || neu(5)) {
        let t = [...app.ui.el.querySelectorAll(".tabs [data-act]")].filter((q) => !q.disabled && q.offsetParent !== null), i = t.findIndex((q) => q.matches(".sel,.on,[aria-selected=true],[aria-pressed=true]"));
        t.length && t[(Math.max(i, 0) + (b[5] ? 1 : t.length - 1)) % t.length].click();
      }
      if (app.state === "menu") {
        let x = padAchse(g.axes[2], .16, 1.4), y = padAchse(g.axes[3], .16, 1.4), o = app.orb;
        (x || y) && ((o.ty -= x * dt * 2.6), (o.tp = lt(o.tp + y * dt * .8, .03, .75)), (o.hold = 3));
      }
    }
    P.rich = rich; P.alt = b;
    /* Rütteln nach Reifenlast, Nitro und Leitplanke */
    if (frei && Nt.d.set.vib && (P.rt -= dt) <= 0) {
      P.rt = .1; let m = app.R.me, r = app.R.state === "run" && !m.out ? reifenLast(m, 0) : null;
      if (r) { let f = Math.max(r.kurve * .3, r.bremse * .5, r.antrieb * .55, r.drift * .45), s = Math.max(m.wall > .3 && m.sp > 5 ? .5 : 0, P.nos && m.nos > 0 && app.R.mode !== "drift" ? .22 : 0, r.drift * .15); f + s > .06 && performance.now() > (P.stoss || 0) && padBrumm(130, s, f); }
    }
  }
