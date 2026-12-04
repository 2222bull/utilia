/* Fondos animados por producto para la carta 3D. Sin imágenes: todo se dibuja en un canvas.
   Cada producto tiene colores, una luz y una o más capas de partículas. Al cambiar de producto
   hace un fundido. Respeta "reducir movimiento" (queda quieto) y se pausa si la pestaña no se ve. */
(function () {
  const T = {
    /* ---- Burger Bull ---- */
    clasica:   { bg: ["#3a0b08", "#120403"], glow: "#ff5a2a", name: "#fff1e0", L: [["bokeh", ["#ff4a2a", "#ffb020"], 22, [18, 60], .25], ["rays", "#ff9a3a", 5]] },
    bacon:     { bg: ["#2a1208", "#0c0503"], glow: "#ff7a2a", L: [["smoke", "#c9a58a", 18, [60, 140], .35], ["embers", "#ff8a2a", 26, [2, 4], .9]] },
    diablo:    { bg: ["#4a0505", "#0d0101"], glow: "#ff2a00", name: "#ffd23a", L: [["flames", "#ff4a00", 34, [30, 90], 1.4], ["embers", "#ffd23a", 50, [1.5, 3.5], 1.6]] },
    blue:      { bg: ["#0b1e33", "#040a12"], glow: "#4a9dff", L: [["bokeh", ["#5fb0ff", "#cfe6ff", "#2a5f9a"], 24, [14, 50], .2], ["veins", "#6fb6ff", 6]] },
    triple:    { bg: ["#3a2304", "#120a01"], glow: "#ffb000", L: [["drips", "#ffb21a", 14, [10, 22], .7], ["bokeh", ["#ffcc33", "#ff9a00"], 14, [12, 40], .2]] },
    chicken:   { bg: ["#3a2a08", "#130c02"], glow: "#ffd24a", L: [["rays", "#ffd86a", 7], ["fall", ["#f2c14e", "#e09a2a"], 22, [4, 8], .45, "crumb"]] },
    verde:     { bg: ["#0b2a12", "#031006"], glow: "#4ad66a", L: [["fall", ["#2f8f3a", "#58c45a", "#1d6b2a", "#8fd16a"], 30, [10, 22], .6, "leaf"], ["bokeh", ["#7aff8a", "#c4ff7a"], 14, [8, 30], .18]] },
    papasbull: { bg: ["#3a1a06", "#120702"], glow: "#ffa21a", L: [["drips", "#ffb21a", 10, [8, 18], .6], ["fall", ["#b5432a", "#8a2a1a"], 18, [4, 7], .5, "crumb"]] },
    aros:      { bg: ["#33200a", "#110a03"], glow: "#ffb04a", L: [["rings", "#f0b45a", 12, [24, 60], .35]] },
    papas:     { bg: ["#3a2a06", "#120c02"], glow: "#ffd23a", L: [["fall", ["#ffffff", "#f3eee2"], 40, [1.5, 3], .5, "salt"], ["fall", ["#f0b43a", "#e3a02a"], 10, [26, 40], .35, "fry"]] },
    /* ---- Pizza Bull ---- */
    muzza:      { bg: ["#2a1a10", "#0c0805"], glow: "#fff2d6", L: [["smoke", "#fff4e0", 16, [60, 130], .3], ["bokeh", ["#fff2c9", "#ffe09a"], 14, [10, 34], .15]] },
    pepperoni:  { bg: ["#3a0a08", "#120302"], glow: "#ff3a2a", name: "#fff1e0", L: [["fall", ["#b8231a", "#d4372a", "#9a1a12"], 18, [14, 26], .4, "disc"], ["embers", "#ff7a3a", 18, [1.5, 3], .8]] },
    margherita: { bg: ["#0f2a14", "#2a0a08"], glow: "#ffffff", L: [["tricolor", null, 1], ["fall", ["#2f8f3a", "#3aa84a"], 16, [10, 18], .4, "leaf"]] },
    fugazzeta:  { bg: ["#2e2410", "#0e0b04"], glow: "#fff0c0", L: [["rings", "#efe6c8", 14, [18, 46], .3], ["smoke", "#fff0d8", 10, [60, 120], .25]] },
    jamon:      { bg: ["#3a0f12", "#110405"], glow: "#ff6a5a", name: "#fff1e0", L: [["fall", ["#e2483a", "#c4321f", "#7aa03a"], 22, [12, 22], .45, "strip"]] },
    "4quesos":  { bg: ["#3a2e08", "#120e02"], glow: "#ffe26a", L: [["bokeh", ["#ffe36a", "#fff2b0", "#e8c23a"], 30, [10, 46], .22]] },
    rucula:     { bg: ["#102a10", "#2a0d10"], glow: "#9aff7a", L: [["fall", ["#3a8f2a", "#2a6b1d", "#5aa83a"], 30, [10, 20], .55, "leaf"], ["fall", ["#d96a6a", "#c45555"], 8, [16, 26], .35, "strip"]] },
    hothoney:   { bg: ["#3a2003", "#140a01"], glow: "#ffb300", L: [["hex", "#ffb300", 1], ["drips", "#ffb300", 12, [8, 18], .55], ["embers", "#ff5a1a", 22, [1.5, 3], 1]] },
    /* ---- Bull Café ---- */
    espresso:   { bg: ["#24140c", "#0a0503"], glow: "#c98a4a", L: [["steam", "#f3e6d8", 7, [30, 60], .5], ["fall", ["#4a2a18", "#6b3e22"], 12, [6, 10], .3, "bean"]] },
    cortado:    { bg: ["#2a1a10", "#0c0705"], glow: "#e8c49a", L: [["steam", "#fff3e6", 6, [30, 60], .45], ["swirl", "#e8cfb0", 1]] },
    cappuccino: { bg: ["#2a170c", "#0c0603"], glow: "#d9a06a", L: [["fall", ["#5a3018", "#7a4422"], 60, [1, 2.5], .35, "dust"], ["steam", "#fff3e6", 5, [30, 60], .45]] },
    latte:      { bg: ["#2e1e12", "#0d0805"], glow: "#f0d2aa", L: [["swirl", "#f5e2c8", 1], ["bokeh", ["#f7e3c4", "#d9b48a"], 12, [10, 30], .15]] },
    flatwhite:  { bg: ["#1e1a18", "#080707"], glow: "#e6d6c4", L: [["swirl", "#efe3d4", 1], ["steam", "#ffffff", 4, [30, 50], .4]] },
    iced:       { bg: ["#0c2230", "#040b10"], glow: "#8fd6ff", L: [["fall", ["#cfefff", "#a6dcff", "#ffffff"], 14, [14, 26], .5, "ice"], ["rise", "#d8f2ff", 30, [2, 5], .6]] },
    chocolate:  { bg: ["#2a1208", "#0c0503"], glow: "#b8642a", L: [["steam", "#fff0e0", 6, [30, 60], .45], ["fall", ["#5a2a12", "#7a3a18"], 50, [1, 2.5], .35, "dust"]] },
    medialunas: { bg: ["#3a2a0c", "#140c03"], glow: "#ffcf6a", L: [["rays", "#ffd98a", 8], ["bokeh", ["#ffe3a0", "#ffcf6a"], 16, [10, 36], .18]] },
    tostado:    { bg: ["#33200e", "#110a04"], glow: "#ffb45a", L: [["fall", ["#d79a4a", "#b97a32"], 30, [2, 5], .4, "crumb"], ["smoke", "#fff0d8", 8, [60, 110], .25]] },
    avocado:    { bg: ["#162a10", "#060f04"], glow: "#b8e86a", L: [["fall", ["#6ba83a", "#8fc44a", "#4a7f2a"], 20, [10, 20], .45, "leaf"], ["bokeh", ["#d8ff8a", "#ffe08a"], 12, [10, 30], .16]] },
    cheesecake: { bg: ["#2a0f1c", "#0e0408"], glow: "#ff7aa8", name: "#fff1e0", L: [["fall", ["#c41d4a", "#3a3a8f", "#7a2a8f"], 22, [7, 12], .45, "berry"], ["bokeh", ["#ffd0e0", "#ff9ac0"], 12, [10, 32], .16]] },
    brownie:    { bg: ["#1e0f08", "#080402"], glow: "#a8642a", L: [["fall", ["#3a1a0c", "#5a2a12"], 16, [6, 12], .4, "chip"], ["fall", ["#ffffff"], 40, [1, 2], .3, "dust"]] }
  };
  const DEF = { bg: ["#1a1a1a", "#070707"], glow: "#ffffff", L: [["bokeh", ["#ffffff"], 12, [10, 30], .12]] };

  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let stage, cv, ctx, W = 0, H = 0, dpr = 1, cur = null, prev = null, fade = 1, last = 0, raf = 0;
  const rnd = (a, b) => a + Math.random() * (b - a), pick = (a) => (Array.isArray(a) ? a[(Math.random() * a.length) | 0] : a);

  function mount() {
    stage = document.getElementById("stage"); if (!stage) return false;
    cv = document.createElement("canvas"); cv.className = "theme-bg"; cv.setAttribute("aria-hidden", "true");
    cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;-webkit-mask-image:linear-gradient(#000 0%,#000 38%,rgba(0,0,0,.35) 58%,transparent 78%);mask-image:linear-gradient(#000 0%,#000 38%,rgba(0,0,0,.35) 58%,transparent 78%)";
    const after = stage.querySelector(".shade") || stage.querySelector(".table");
    if (after && after.nextSibling) stage.insertBefore(cv, after.nextSibling); else stage.insertBefore(cv, stage.firstChild);
    ctx = cv.getContext("2d");
    resize(); addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) { last = 0; loop(); } });
    return true;
  }
  function resize() { const r = stage.getBoundingClientRect(); dpr = Math.min(1.5, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); if (cur) { cur.parts = build(cur.t); } }

  function build(t) {
    const parts = [];
    t.L.forEach(([type, col, n, sz, sp, shape]) => {
      const k = Math.max(1, Math.round((n || 1) * Math.min(1.2, W / 900 + .35)));
      for (let i = 0; i < k; i++) parts.push(spawn(type, col, sz, sp, shape, true));
    });
    return parts;
  }
  function spawn(type, col, sz, sp, shape, init) {
    const s = sz ? rnd(sz[0], sz[1]) : 0;
    const p = { type, c: pick(col), s, sp: sp || .3, shape, a: rnd(0, Math.PI * 2), r: rnd(-1, 1), x: rnd(0, W), y: init ? rnd(0, H) : 0, ph: rnd(0, 100), o: rnd(.35, 1) };
    if (type === "fall") p.y = init ? rnd(-H * .1, H) : -40;
    if (type === "rise" || type === "embers" || type === "flames" || type === "smoke" || type === "steam") p.y = init ? rnd(0, H) : H + 40;
    if (type === "steam") { p.x = W * rnd(.3, .7); }
    if (type === "drips") { p.x = rnd(0, W); p.y = init ? rnd(-40, H * .5) : -20; p.len = rnd(20, 70); }
    if (type === "rays" || type === "veins" || type === "tricolor" || type === "swirl" || type === "hex") p.n = sz || col;
    p.col = col; p.sz = sz; p.shape = shape;
    return p;
  }
  function recycle(p) { Object.assign(p, spawn(p.type, p.col, p.sz, p.sp, p.shape, false)); }

  function drawBg(t, alpha) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, t.bg[0]); g.addColorStop(1, t.bg[1]);
    ctx.globalAlpha = alpha; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const rg = ctx.createRadialGradient(W / 2, H * .38, 0, W / 2, H * .38, Math.max(W, H) * .6);
    rg.addColorStop(0, hexA(t.glow, .35)); rg.addColorStop(1, hexA(t.glow, 0));
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
  }
  function hexA(h, a) { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }

  function drawParts(parts, alpha, dt, time) {
    for (const p of parts) {
      const v = p.sp * dt * 60;
      ctx.globalAlpha = alpha * p.o;
      switch (p.type) {
        case "bokeh": {
          p.x += Math.sin(time / 3000 + p.ph) * .15 * v; p.y += Math.cos(time / 3500 + p.ph) * .12 * v;
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.s); g.addColorStop(0, hexA(p.c, .55)); g.addColorStop(1, hexA(p.c, 0));
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 7); ctx.fill(); break; }
        case "embers": case "rise": {
          p.y -= v * (p.type === "embers" ? 1.6 : 1); p.x += Math.sin(time / 600 + p.ph) * .6;
          if (p.y < -20) recycle(p);
          ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = p.type === "embers" ? 8 : 0;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
          if (p.type === "rise") { ctx.strokeStyle = hexA(p.c, .6); ctx.lineWidth = 1; ctx.stroke(); } break; }
        case "flames": {
          p.y -= v * 1.2; p.x += Math.sin(time / 400 + p.ph) * .8; const life = 1 - p.y / H;
          if (p.y < H * .1) recycle(p);
          const s = p.s * (1 - life * .6), g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, s);
          g.addColorStop(0, "rgba(255,220,120,.5)"); g.addColorStop(.4, hexA(p.c, .35)); g.addColorStop(1, hexA(p.c, 0));
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, s, 0, 7); ctx.fill(); break; }
        case "smoke": case "steam": {
          p.y -= v * (p.type === "steam" ? .9 : .5); p.x += Math.sin(time / 1500 + p.ph) * (p.type === "steam" ? .9 : .4);
          const life = Math.max(0, Math.min(1, (H - p.y) / H));
          if (p.y < -p.s) recycle(p);
          const s = p.s * (.5 + life), g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, s);
          const a = (p.type === "steam" ? .16 : .1) * Math.sin(life * Math.PI);
          g.addColorStop(0, hexA(p.c, a)); g.addColorStop(1, hexA(p.c, 0));
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, s, 0, 7); ctx.fill(); break; }
        case "fall": {
          p.y += v * (p.shape === "dust" || p.shape === "salt" ? .8 : 1.1); p.x += Math.sin(time / 900 + p.ph) * (p.shape === "leaf" ? 1.2 : .3); p.a += p.r * .02 * v;
          if (p.y > H + 40) recycle(p);
          shape(p); break; }
        case "drips": {
          p.y += v * .9; if (p.y > H + p.len) recycle(p);
          const g = ctx.createLinearGradient(p.x, p.y - p.len, p.x, p.y); g.addColorStop(0, hexA(p.c, 0)); g.addColorStop(1, hexA(p.c, .85));
          ctx.fillStyle = g; ctx.fillRect(p.x - p.s / 4, p.y - p.len, p.s / 2, p.len);
          ctx.fillStyle = hexA(p.c, .9); ctx.beginPath(); ctx.arc(p.x, p.y, p.s / 3, 0, 7); ctx.fill(); break; }
        case "rings": {
          p.y -= v * .3; p.x += Math.sin(time / 1800 + p.ph) * .4; p.a += p.r * .01 * v; if (p.y < -p.s) { recycle(p); p.y = H + p.s; }
          ctx.strokeStyle = hexA(p.c, .5); ctx.lineWidth = p.s * .28;
          ctx.save(); ctx.translate(p.x, p.y); ctx.scale(1, .55 + .3 * Math.sin(p.a)); ctx.beginPath(); ctx.arc(0, 0, p.s, 0, 7); ctx.stroke(); ctx.restore(); break; }
        case "rays": {
          const n = p.n || 6, cx = W / 2, cy = -H * .1;
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.sin(time / 6000) * .15);
          for (let i = 0; i < n; i++) { const ang = Math.PI / 2 + (i - (n - 1) / 2) * .22;
            const g = ctx.createLinearGradient(0, 0, Math.cos(ang) * H * 1.3, Math.sin(ang) * H * 1.3); g.addColorStop(0, hexA(p.c, .22)); g.addColorStop(1, hexA(p.c, 0));
            ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ang - .05) * H * 1.4, Math.sin(ang - .05) * H * 1.4); ctx.lineTo(Math.cos(ang + .05) * H * 1.4, Math.sin(ang + .05) * H * 1.4); ctx.fill(); }
          ctx.restore(); break; }
        case "veins": {
          ctx.strokeStyle = hexA(p.c, .18); ctx.lineWidth = 2;
          for (let i = 0; i < (p.n || 5); i++) { ctx.beginPath(); const y0 = H * (i + .5) / (p.n || 5);
            for (let x = 0; x <= W; x += 20) { const y = y0 + Math.sin(x / 90 + i * 2 + time / 4000) * 30 + Math.sin(x / 37 + i) * 8; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } break; }
        case "swirl": {
          ctx.strokeStyle = hexA(p.c, .16); ctx.lineWidth = 3; const cx = W / 2, cy = H * .4;
          for (let i = 0; i < 7; i++) { ctx.beginPath(); for (let k = 0; k < 120; k++) { const t = k / 120 * Math.PI * 4, r = 30 + i * 26 + t * 14;
            const x = cx + Math.cos(t + time / 5000 + i * .4) * r * 1.6, y = cy + Math.sin(t + time / 5000 + i * .4) * r * .55; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } break; }
        case "tricolor": {
          [["#1f8a3a", 0], ["#f4f0e6", 1], ["#c8272a", 2]].forEach(([c, i]) => { ctx.fillStyle = hexA(c, .14); ctx.beginPath(); const y0 = H * .15 + i * H * .12;
            ctx.moveTo(0, y0); for (let x = 0; x <= W; x += 24) ctx.lineTo(x, y0 + Math.sin(x / 140 + time / 1400 + i) * 18); ctx.lineTo(W, y0 + H * .12); for (let x = W; x >= 0; x -= 24) ctx.lineTo(x, y0 + H * .12 + Math.sin(x / 140 + time / 1400 + i + .5) * 18); ctx.fill(); }); break; }
        case "hex": {
          ctx.strokeStyle = hexA(p.c, .12); ctx.lineWidth = 2; const r = 34, h = r * Math.sqrt(3), off = (time / 60) % h;
          for (let y = -h; y < H + h; y += h) for (let x = 0, c = 0; x < W + r * 2; x += r * 1.5, c++) { const yy = y + (c % 2 ? h / 2 : 0) + off;
            ctx.beginPath(); for (let k = 0; k < 6; k++) { const a = Math.PI / 3 * k; ctx.lineTo(x + r * Math.cos(a), yy + r * Math.sin(a)); } ctx.closePath(); ctx.stroke(); } break; }
      }
    }
    ctx.globalAlpha = 1;
  }
  function shape(p) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c;
    switch (p.shape) {
      case "leaf": ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * .42, 0, 0, 7); ctx.fill(); ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-p.s, 0); ctx.lineTo(p.s, 0); ctx.stroke(); break;
      case "disc": ctx.beginPath(); ctx.arc(0, 0, p.s, 0, 7); ctx.fill(); ctx.fillStyle = "rgba(0,0,0,.18)"; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(Math.cos(i * 2.1) * p.s * .5, Math.sin(i * 2.1) * p.s * .5, p.s * .14, 0, 7); ctx.fill(); } break;
      case "strip": ctx.fillRect(-p.s, -p.s * .18, p.s * 2, p.s * .36); break;
      case "fry": ctx.fillRect(-p.s / 2, -p.s * .09, p.s, p.s * .18); break;
      case "ice": ctx.globalAlpha *= .7; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5; ctx.fillStyle = hexA(p.c, .25); ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s); ctx.strokeRect(-p.s / 2, -p.s / 2, p.s, p.s); break;
      case "berry": ctx.beginPath(); ctx.arc(0, 0, p.s, 0, 7); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.arc(-p.s * .35, -p.s * .35, p.s * .25, 0, 7); ctx.fill(); break;
      case "bean": ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * .65, 0, 0, 7); ctx.fill(); ctx.strokeStyle = "rgba(0,0,0,.4)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-p.s * .8, 0); ctx.quadraticCurveTo(0, p.s * .3, p.s * .8, 0); ctx.stroke(); break;
      case "chip": ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.lineTo(p.s * .8, p.s * .6); ctx.lineTo(-p.s * .8, p.s * .6); ctx.closePath(); ctx.fill(); break;
      case "crumb": ctx.beginPath(); ctx.moveTo(-p.s, -p.s * .4); ctx.lineTo(p.s * .6, -p.s); ctx.lineTo(p.s, p.s * .5); ctx.lineTo(-p.s * .4, p.s); ctx.closePath(); ctx.fill(); break;
      default: ctx.beginPath(); ctx.arc(0, 0, p.s, 0, 7); ctx.fill();
    }
    ctx.restore();
  }

  function frame(time) {
    const dt = last ? Math.min(.05, (time - last) / 1000) : .016; last = time;
    ctx.clearRect(0, 0, W, H);
    if (fade < 1) { fade = Math.min(1, fade + dt / .6); }
    if (prev && fade < 1) { drawBg(prev.t, 1); drawParts(prev.parts, 1 - fade, dt, time); }
    if (cur) { drawBg(cur.t, prev && fade < 1 ? fade : 1); drawParts(cur.parts, fade, dt, time); }
    if (fade >= 1) prev = null;
  }
  function loop() { cancelAnimationFrame(raf); if (document.hidden) return; raf = requestAnimationFrame((t) => { frame(t); if (!reduce) loop(); }); }

  window.Theme = {
    set(id) {
      if (!cv && !mount()) return;
      const key = String(id || "").replace(/^pizza-/, ""), t = T[key] || DEF;
      if (cur && cur.key === key) return;
      if (t.name) stage.style.setProperty("--namec", t.name); else stage.style.removeProperty("--namec");
      prev = cur; cur = { key, t, parts: null }; cur.parts = build(t); fade = prev ? 0 : 1;
      if (reduce) { fade = 1; prev = null; frame(performance.now()); } else loop();
    }
  };
})();
