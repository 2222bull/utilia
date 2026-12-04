/* Motor de carta interactiva 3D — rueda de productos + ingredientes con fotos reales en 3D (Three.js).
   Se configura con window.C3 (ver index.html de cada marca). Usa core.js (window.Bull) para el pedido. */
{
const C = window.C3, $ = (s) => document.querySelector(s), E = Bull.esc, fmt = Bull.money;
const ING = C.ING, P = C.items, EXTRAS = C.extras;
const exOf = (p) => p.extras || EXTRAS;
[EXTRAS, ...P.map((p) => p.extras || [])].forEach((L) => L.forEach((e) => (ING["x_" + e.k] = Object.assign({}, ING[e.k], { n: e.n, $: e.$ }))));
const ALG = C.alg || [{ k: "gluten", n: "Gluten" }, { k: "lacteos", n: "Lácteos" }, { k: "huevo", n: "Huevo" }, { k: "mostaza", n: "Mostaza" }];
const firstImg = (k) => ING[k] && ING[k].img && ING[k].img.length ? "img/ing/" + ING[k].img[0] + ".webp" : "";

/* ---------- textura de la mesa ---------- */
function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function drawTable() {
  const S = 1024, c = document.createElement("canvas"); c.width = c.height = S; const g = c.getContext("2d"), R = rng(11);
  if (C.table === "plancha") {
    g.fillStyle = "#1b1c1e"; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 900; i++) { const y = R() * S; g.strokeStyle = `rgba(${R() < .5 ? "255,255,255" : "0,0,0"},${.02 + R() * .05})`; g.lineWidth = .5 + R() * 1.5; g.beginPath(); g.moveTo(0, y); g.lineTo(S, y + (R() - .5) * 6); g.stroke(); }
    for (let i = 0; i < 40; i++) { const x = R() * S, y = R() * S, r = 20 + R() * 90; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${R() < .6 ? "70,45,20" : "10,8,6"},${.25 + R() * .3})`); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,230,190,${R() * .08})`; g.fillRect(R() * S, R() * S, 1 + R() * 3, 1); }
  } else if (C.table === "marmol") {
    g.fillStyle = "#e9e4dc"; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${R() < .5 ? "120,105,90" : "255,255,255"},${R() * .08})`; g.fillRect(R() * S, R() * S, 1 + R() * 3, 1 + R() * 3); }
    for (let v = 0; v < 9; v++) { let x = R() * S, y = 0; g.strokeStyle = `rgba(${R() < .5 ? "110,100,92" : "150,135,120"},${.18 + R() * .25})`; g.lineWidth = .6 + R() * 2.4; g.beginPath(); g.moveTo(x, y);
      while (y < S) { x += (R() - .5) * 40 + (R() - .3) * 8; y += 10 + R() * 26; g.lineTo(x, y); } g.stroke(); }
    for (let i = 0; i < 12; i++) { const x = R() * S, y = R() * S, r = 60 + R() * 160; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, "rgba(255,255,255,.25)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
  } else {
    g.fillStyle = "#143524"; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 6000; i++) { g.fillStyle = `rgba(${R() < .5 ? "0,0,0" : "120,170,140"},${R() * .12})`; g.fillRect(R() * S, R() * S, 1 + R() * 3, 1 + R() * 3); }
    for (let i = 0; i < 30; i++) { const x = R() * S, y = R() * S, r = 30 + R() * 120; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${R() < .5 ? "8,25,16" : "40,80,58"},.35)`); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
    for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(250,248,240,${.15 + R() * .5})`; const s = R() * 2.2; g.fillRect(R() * S, R() * S, s, s); }
  }
  return c.toDataURL("image/jpeg", .85);
}
const TEX = {}; let curTable = null;
function setTable(kind) { if (kind === curTable) return; curTable = kind; C.table = kind; TEX[kind] = TEX[kind] || drawTable(); document.documentElement.style.setProperty("--tex", `url(${TEX[kind]})`); }
setTable(C.table);

/* ---------- maqueta ---------- */
$("#carta").innerHTML = `
  <section class="stage" id="stage" aria-label="Rueda de productos" tabindex="0">
    <div class="table"></div><div class="shade"></div><div class="names" id="names"></div>
    <div class="wheel" id="wheel"></div><canvas id="fx"></canvas>
    <button class="nav prev" id="prev" aria-label="Anterior">←</button><button class="nav next" id="next" aria-label="Siguiente">→</button>
    <div class="foot"><p class="hint" id="hint">${E(C.hint)}</p><div class="cats" id="cats">${C.cats.map((c) => `<button data-c="${c.c}">${E(c.n)}</button>`).join("")}</div><div class="dots" id="dots"></div></div>
  </section>
  <aside class="panel" aria-live="polite"><div class="pscroll" id="pscroll"></div>
    <div class="buy"><div class="qty"><button id="qMinus" aria-label="Menos">−</button><span id="qVal">1</span><button id="qPlus" aria-label="Más">+</button></div><button class="add" id="addBtn">Agregar</button></div></aside>`;

/* ---------- nombre gigante ---------- */
let nameEl = null, W = 0, H = 0;
const stage = $("#stage"), wheel = $("#wheel");
function fitName(el) {
  el.style.fontSize = "100px"; const w = el.scrollWidth || 1;
  const fs = Math.min(100 * (W * .94) / w, H * .26, 260); el.style.fontSize = fs + "px";
  const d = items[settled] && items[settled].getBoundingClientRect(), sr = stage.getBoundingClientRect();
  const top = d && d.height ? d.top - sr.top + d.height * .12 : H * .3; el.style.top = Math.max(8, top - fs * .9) + "px";
}
function showName(i) {
  if (nameEl) { const o = nameEl; o.classList.add("out"); setTimeout(() => o.remove(), 600); }
  const el = document.createElement("div"); el.className = "bigname in"; el.textContent = P[i].n; $("#names").appendChild(el);
  fitName(el); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove("in"))); nameEl = el;
}

/* ---------- estado y rueda ---------- */
const cfg = P.map((p) => ({ size: 0, off: new Set(), ext: new Set(), qty: 1, opt: Object.fromEntries((p.opts || []).map((g) => [g.key, 0])) }));
const optSel = (i) => (P[i].opts || []).map((g) => [g, g.choices[cfg[i].opt[g.key]]]);
let cur = 0, target = 0, settled = -1, sel = -1;
/* pizza: con WebGL se dibuja como objeto 3D (borde inflado y centro hundido); el div queda para tocarla. Sin WebGL se ve la foto inclinada */
const discHTML = (p) => `<div class="tilt"><i class="cshadow"></i><img class="prod" alt="${E(p.n)}" src="${p.img}" draggable="false"></div>`;
const freeHTML = (p) => `<div class="float"><div class="shadow"></div><div class="tilt"><img class="prod" alt="${E(p.n)}" src="${p.img}" draggable="false"></div></div>`;
wheel.innerHTML = P.map((p, i) => `<div class="item ${p.shape}" data-i="${i}">${p.shape === "disc" ? discHTML(p) : freeHTML(p)}</div>`).join("");
const items = [...wheel.children];
$("#dots").innerHTML = P.map((p, i) => `<button aria-label="${E(p.n)}" data-i="${i}"></button>`).join("");
const dots = [...$("#dots").children];
function layout() { W = stage.clientWidth; H = stage.clientHeight; const S = Math.min(W * .62, H * .6, 460); document.documentElement.style.setProperty("--S", S + "px"); three && three.resize(); if (nameEl) requestAnimationFrame(() => fitName(nameEl)); }
const POS = P.map(() => ({ x: 0, y: 0, sc: 1, o: 1, b: 1 }));
function placeItems() {
  const R = Math.min(W * .85, 700), S = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--S")) || 300;
  items.forEach((el, i) => {
    const d = i - cur, ad = Math.abs(d), ang = d * .62;
    const ps = POS[i]; ps.x = W / 2 + Math.sin(ang) * R * .92; ps.y = H / 2 + (1 - Math.cos(ang)) * R * .5 + H * .03; ps.sc = Math.max(.25, 1 - ad * .42); ps.size = S * ps.sc; ps.o = Math.max(0, Math.min(1, 2.6 - ad)); ps.b = 1 - Math.min(ad, 1) * .45;
    el.style.transform = `translate(-50%,-50%) translate(${Math.sin(ang) * R * .92}px,${(1 - Math.cos(ang)) * R * .5 + H * .03}px) scale(${Math.max(.25, 1 - ad * .42)})`;
    el.style.opacity = Math.max(0, Math.min(1, 2.6 - ad)); el.style.zIndex = 100 - Math.round(ad * 10);
    el.style.filter = `brightness(${1 - Math.min(ad, 1) * .45})`; el.classList.toggle("sel", i === sel);
  });
}
function go(i) { target = Math.max(0, Math.min(P.length - 1, i)); }
function onSettle(i) {
  settled = i; showName(i); dots.forEach((d, k) => d.classList.toggle("on", k === i));
  [...$("#cats").children].forEach((b) => b.classList.toggle("on", b.dataset.c === P[i].c));
  if (sel !== i) { sel = -1; three && three.clear(); }
  if (P[i].table) setTable(P[i].table);
  if (C.onSettle) C.onSettle(P[i]);
  if (window.Theme) window.Theme.set(P[i].id);
  renderPanel();
}
const activeParts = (i) => { const c = cfg[i]; return [...P[i].ing.filter((k) => !c.off.has(k)), ...[...c.ext].map((k) => "x_" + k)].filter((k) => ING[k] && ING[k].fly !== false && ING[k].img && ING[k].img.length); };
function select(i) { sel = i; three && three.burst(activeParts(i)); $("#hint").textContent = "Tocá un ingrediente de la lista para sacarlo o sumá extras"; }
let down = null, moved = 0, pointer = null;
stage.addEventListener("pointerdown", (e) => { if (e.target.closest(".nav,.dots,.cats")) return; down = { x: e.clientX, c: cur }; moved = 0; stage.setPointerCapture(e.pointerId); });
stage.addEventListener("pointermove", (e) => { const r = stage.getBoundingClientRect(); pointer = { x: e.clientX - r.left, y: e.clientY - r.top }; if (!down) return; const dx = e.clientX - down.x; moved = Math.max(moved, Math.abs(dx)); if (moved > 6) { cur = down.c - dx / (W * .32); target = cur; } });
stage.addEventListener("pointerup", (e) => {
  if (!down) return; const tap = moved < 7; down = null;
  if (tap) { const it = document.elementsFromPoint(e.clientX, e.clientY).find((n) => n.classList && n.classList.contains("item")); if (it) { const i = +it.dataset.i; if (i === settled && Math.abs(cur - i) < .05) select(i); else go(i); } }
  else go(Math.round(cur));
});
stage.addEventListener("pointerleave", () => { pointer = null; });
stage.addEventListener("pointercancel", () => { down = null; go(Math.round(cur)); });
let acc = 0, lastW = 0;
stage.addEventListener("wheel", (e) => {
  const hz = Math.abs(e.deltaX) > Math.abs(e.deltaY), dd = hz ? e.deltaX : e.deltaY;
  if (!hz && (scrollY > 5 || (dd > 0 && target >= P.length - 1) || (dd < 0 && target <= 0))) return;
  e.preventDefault(); acc += dd; const now = performance.now();
  if (Math.abs(acc) > 40 && now - lastW > 260) { go(target + (acc > 0 ? 1 : -1)); acc = 0; lastW = now; }
}, { passive: false });
$("#prev").onclick = () => go(target - 1); $("#next").onclick = () => go(target + 1);
$("#dots").onclick = (e) => { const b = e.target.closest("button"); if (b) go(+b.dataset.i); };
$("#cats").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.c === "bebidas") { document.getElementById("lista").scrollIntoView(); return; } go(P.findIndex((p) => p.c === b.dataset.c)); };
stage.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") go(target - 1); if (e.key === "ArrowRight") go(target + 1); if (e.key === "Enter") select(settled); });

/* ---------- panel ---------- */
function allergens(i) { const s = new Set([...(C.baseAlg || []), ...(P[i].baseAlg || [])]); [...P[i].ing.filter((k) => !cfg[i].off.has(k)), ...[...cfg[i].ext]].forEach((k) => (ING[k].a || []).forEach((a) => s.add(a))); optSel(i).forEach(([, ch]) => (ch.a || []).forEach((a) => s.add(a))); return s; }
function unit(i) { const c = cfg[i]; return P[i].sizes[c.size].$ + optSel(i).reduce((s, [, ch]) => s + (ch.$ || 0), 0) + [...c.ext].reduce((s, k) => s + exOf(P[i]).find((e) => e.k === k).$, 0); }
const chipImg = (k) => firstImg(k) ? `<img src="${firstImg(k)}" alt="">` : "";
function renderPanel() {
  const i = settled, p = P[i], c = cfg[i], al = allergens(i), cat = C.cats.find((x) => x.c === p.c);
  const exs = p.noExtras ? [] : exOf(p);
  $("#pscroll").innerHTML = `
    <p class="count">${E(cat ? cat.n : "")} · ${i + 1} de ${P.length}${p.tag ? `<span class="ptag">${E(p.tag)}</span>` : ""}</p>
    <h1 class="pname">${E(p.n)}</h1>
    <p class="from">${p.sizes.length > 1 ? "desde " : ""}${fmt(p.sizes[0].$)}</p>
    <p class="desc">${E(p.d)}</p>
    <h3>Ingredientes <span>tocá para sacar</span></h3>
    <div class="chips">${p.ing.filter((k) => !ING[k].fixed).map((k) => `<button class="chip ${c.off.has(k) ? "off" : ""} ${firstImg(k) ? "" : "noimg"}" data-ing="${k}" aria-pressed="${!c.off.has(k)}">${chipImg(k)}${E(ING[k].n)}</button>`).join("")}</div>
    ${(p.opts || []).map((g) => `<h3>${E(g.n)} <span>elegí una</span></h3><div class="chips" role="radiogroup" aria-label="${E(g.n)}">${g.choices.map((ch, k) => `<button class="chip ex ${c.opt[g.key] === k ? "on" : ""} ${ch.img ? "" : "noimg"}" role="radio" aria-checked="${c.opt[g.key] === k}" data-opt="${g.key}" data-k="${k}">${ch.img ? `<img src="img/ing/${ch.img}.webp" alt="">` : ""}${E(ch.n)}${ch.$ ? ` <em>+${fmt(ch.$)}</em>` : ""}</button>`).join("")}</div>`).join("")}
    ${exs.length ? `<h3>Sumale <span>opcional</span></h3><div class="chips">${exs.map((e) => `<button class="chip ex ${c.ext.has(e.k) ? "on" : ""}" data-ext="${e.k}" aria-pressed="${c.ext.has(e.k)}">${chipImg(e.k)}${c.ext.has(e.k) ? "✓ " : "+ "}${E(e.n)} <em>${fmt(e.$)}</em></button>`).join("")}</div>` : ""}
    <h3>Alérgenos</h3>
    <ul class="alg">${ALG.map((a) => `<li class="${al.has(a.k) ? "yes" : ""}">${a.n}<b>${al.has(a.k) ? "Contiene" : "No contiene"}</b></li>`).join("")}</ul>
    <p class="fine">Calculado según los ingredientes elegidos. Si tenés una alergia, avisanos.</p>
    ${p.sizes.length > 1 ? `<h3>${E(C.sizeLabel)}</h3><div class="seg">${p.sizes.map((s, k) => `<button class="${c.size === k ? "on" : ""}" data-size="${k}">${E(s.n)}<small>${E(s.d)} · ${fmt(s.$)}</small></button>`).join("")}</div>` : ""}`;
  $("#qVal").textContent = c.qty; $("#addBtn").disabled = !!p.soldOut; $("#addBtn").textContent = p.soldOut ? "Agotado por hoy" : `Agregar · ${fmt(unit(i) * c.qty)}`;
}
$("#pscroll").addEventListener("click", (e) => {
  const i = settled, c = cfg[i], b = e.target.closest("button"); if (!b) return;
  if (b.dataset.ing) { const k = b.dataset.ing, on = c.off.has(k); on ? c.off.delete(k) : c.off.add(k); part(i, k, on); }
  if (b.dataset.ext) { const k = b.dataset.ext, on = !c.ext.has(k); on ? c.ext.add(k) : c.ext.delete(k); part(i, "x_" + k, on); }
  if (b.dataset.size) c.size = +b.dataset.size;
  if (b.dataset.opt) c.opt[b.dataset.opt] = +b.dataset.k;
  renderPanel();
});
function part(i, k, on) { if (!three || !ING[k] || ING[k].fly === false || !ING[k].img || !ING[k].img.length) return; if (sel !== i) { if (on) select(i); return; } on ? three.add(k) : three.remove(k); }
$("#qMinus").onclick = () => { const c = cfg[settled]; c.qty = Math.max(1, c.qty - 1); renderPanel(); };
$("#qPlus").onclick = () => { const c = cfg[settled]; c.qty = Math.min(20, c.qty + 1); renderPanel(); };
$("#addBtn").onclick = () => {
  const i = settled, c = cfg[i], p = P[i];
  if (p.soldOut) return;
  const d = [p.sizes.length > 1 ? p.sizes[c.size].n.toLowerCase() : "", ...optSel(i).map(([g, ch]) => ch.t || (g.n + " " + ch.n).toLowerCase()), ...[...c.off].map((k) => "sin " + ING[k].n.toLowerCase()), ...[...c.ext].map((k) => "+ " + exOf(p).find((e) => e.k === k).n.toLowerCase())].filter(Boolean).join(", ");
  Bull.add({ id: p.id, n: p.n, d, p: unit(i), q: c.qty, img: p.img, b: p.brand || "" });
  c.qty = 1; renderPanel(); if (sel !== i) select(i);
};

/* ---------- lista rápida ---------- */
$("#mlist").innerHTML = C.cats.filter((k) => k.c !== "bebidas").map((k) => `<div><h3 class="mh">${E(k.n)}</h3>${P.map((p, i) => p.c !== k.c ? "" : `<div class="row"><img src="${p.img}" alt="" loading="lazy"><div><button class="nm" data-see="${i}">${E(p.n)}</button><p class="ds">${E(p.ing.map((x) => ING[x].n).join(", "))}</p></div>${p.soldOut ? `<span class="plus" style="opacity:.55">Agotado</span>` : `<button class="plus" data-add="${i}" aria-label="Agregar ${E(p.n)}">+ ${fmt(p.sizes[0].$)}</button>`}</div>`).join("")}</div>`).join("")
  + `<div><h3 class="mh">Bebidas</h3>${BEBIDAS.map((d, k) => `<div class="row"><span class="ico"></span><div><b>${E(d.n)}</b></div><button class="plus" data-dr="${k}" aria-label="Agregar ${E(d.n)}">+ ${fmt(d.p)}</button></div>`).join("")}</div>`;
$("#mlist").onclick = (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.see) { const i = +b.dataset.see; go(i); document.getElementById("carta").scrollIntoView(); setTimeout(() => select(i), 800); }
  else if (b.dataset.add) { const p = P[+b.dataset.add]; Bull.add({ id: p.id, n: p.n, d: p.sizes.length > 1 ? p.sizes[0].n.toLowerCase() : "", p: p.sizes[0].$, img: p.img, b: p.brand || "" }); }
  else if (b.dataset.dr) { const d = BEBIDAS[+b.dataset.dr]; Bull.add({ id: d.id, n: d.n, p: d.p }); }
};

/* ---------- hash: #qr y #mesa-N = solo carta · #id abre ese producto ---------- */
function readHash() {
  const h = location.hash.slice(1), solo = h === "qr" || /^mesa-\d{1,3}$/.test(h);
  document.documentElement.classList.toggle("solo-carta", solo);
  $("#mesa").hidden = !Bull.mesa; $("#mesa").textContent = Bull.mesa ? "Mesa " + Bull.mesa : "";
  const pi = P.findIndex((p) => p.id === h); if (pi >= 0) { go(pi); cur = pi; }
}
addEventListener("hashchange", readHash);
window.C3API = { go: (i) => go(i), index: (f) => P.findIndex(f) };

/* ---------- ingredientes 3D con fotos reales ---------- */
let three = null;
function init3D() {
  if (!window.THREE) return null;
  const T = THREE, cv = $("#fx"); let ren;
  try { ren = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }); } catch (e) { return null; }
  ren.setPixelRatio(Math.min(devicePixelRatio, 2)); ren.outputEncoding = T.sRGBEncoding;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(35, 1, .1, 100); cam.position.z = 14;
  scene.add(new T.HemisphereLight(0xffffff, 0x3a2a1a, 1.05));
  const key = new T.DirectionalLight(C.light || 0xffe6c4, .65); key.position.set(3, 5, 8); scene.add(key);
  const loader = new T.TextureLoader(), texCache = {}, geoCache = {};
  function mat(src) {
    if (!texCache[src]) {
      const t = loader.load("img/ing/" + src + ".webp", (tx) => { const im = tx.image; geoCache[src] = im.width / im.height; }); t.encoding = T.sRGBEncoding; t.anisotropy = 4;
      texCache[src] = new T.MeshStandardMaterial({ map: t, transparent: true, alphaTest: .08, side: T.DoubleSide, roughness: .55, metalness: 0 });
    }
    return texCache[src];
  }
  const rnd = (a, b) => a + Math.random() * (b - a);
  let pieces = [], W2 = 1, H2 = 1, wpp = 1, t = 0;
  function resize() { W2 = stage.clientWidth; H2 = stage.clientHeight; ren.setSize(W2, H2, false); cam.aspect = W2 / H2; cam.updateProjectionMatrix(); wpp = 2 * 14 * Math.tan(T.MathUtils.degToRad(17.5)) / H2; }
  const toW = (x, y) => [(x - W2 / 2) * wpp, -(y - H2 / 2) * wpp];
  const plane = new T.PlaneGeometry(1, 1);
  function spawn(ing, delay) {
    const I = ING[ing], src = I.img[Math.floor(Math.random() * I.img.length)];
    const m = new T.Mesh(plane, mat(src)); m.visible = false; scene.add(m);
    const inner = Math.random() < .35;
    pieces.push({ m, src, ing, size: I.s || 1, a: Math.random() * Math.PI * 2, rr: inner ? rnd(.35, .8) : rnd(.95, 1.4), z: inner ? rnd(1.8, 3.2) : rnd(-.2, 2.2),
      pos: new T.Vector3(), vel: new T.Vector3(), ph: Math.random() * 9, sp: new T.Vector3(rnd(.5, 1.2), rnd(.4, 1), rnd(.3, .8)), age: -delay, leave: false, kick: 0, spin: 0, dir: Math.random() < .5 ? 1 : -1, s: 0, roll: rnd(-.6, .6) });
  }
  function leave(f) { pieces.forEach((p) => { if (!p.leave && (!f || f(p))) { p.leave = true; p.vel.set(rnd(-.12, .12), rnd(.12, .26), .15); } }); }
  function count(k) { return ING[k].c || 3; }
  function burst(list) { leave(); let k = 0; list.forEach((ig) => { for (let i = 0; i < count(ig); i++) spawn(ig, (k++) * 2.2); }); }
  function add(ig) { for (let i = 0; i < count(ig); i++) spawn(ig, i * 3); }
  function frame(center, prad, ptr) {
    t += .016; updatePizzas();
    for (const p of pieces) {
      p.age++; if (p.age < 0) { p.m.visible = false; continue; } p.m.visible = true;
      if (p.age === 0) { p.pos.set(center[0] + rnd(-.15, .15) * prad, center[1] + rnd(-.1, .1) * prad, -.5); p.vel.set(Math.cos(p.a) * rnd(.22, .4), Math.sin(p.a) * .16 + .2, .12); }
      if (p.leave) { p.vel.y -= .012; p.pos.add(p.vel); p.s *= .92; }
      else {
        p.a += .0022 * p.dir;
        const tx = center[0] + Math.cos(p.a) * prad * p.rr * 1.05, ty = center[1] + Math.sin(p.a) * prad * p.rr * .62 + Math.sin(t * 1.3 + p.ph) * .12 + prad * .08;
        p.vel.x += (tx - p.pos.x) * .03; p.vel.y += (ty - p.pos.y) * .03; p.vel.z += (p.z - p.pos.z) * .03;
        if (ptr) { const dx = p.pos.x - ptr[0], dy = p.pos.y - ptr[1], d = Math.hypot(dx, dy), R = prad * .45; if (d < R && d > .001) { const f = (1 - d / R) * .09; p.vel.x += dx / d * f; p.vel.y += dy / d * f; p.vel.z += f * .6; p.kick = Math.min(p.kick + .05, .5); } }
        p.vel.multiplyScalar(.87); p.pos.add(p.vel); p.s = Math.min(1, p.age / 22);
      }
      p.kick *= .96; p.spin += p.kick * .25;
      const ar = geoCache[p.src] || 1, base = prad * .36 * p.size * p.s * (1 - Math.exp(-p.s * 4));
      p.m.scale.set(Math.max(base * Math.sqrt(ar), .0001), Math.max(base / Math.sqrt(ar), .0001), 1);
      p.m.position.copy(p.pos);
      p.m.rotation.set(-.5 + Math.sin(t * p.sp.x + p.ph) * .45 + p.spin * .4, Math.sin(t * p.sp.y + p.ph * 2) * .5 + p.spin * .3, p.roll + Math.sin(t * p.sp.z + p.ph) * .35 + p.spin);
    }
    pieces = pieces.filter((p) => { if (p.leave && p.s < .02) { scene.remove(p.m); return false; } return true; });
    ren.render(scene, cam);
  }
  /* ---- pizzas 3D: perfil napolitano (centro apenas hundido, cornicione alto y ancho) ---- */
  const prof = [[0,-.05],[.9,-.05],[.965,-.045],[.99,-.028],[1,-.002],[.996,.034],[.978,.07],[.95,.098],[.915,.11],[.88,.102],[.853,.08],[.832,.052],[.806,.03],[.74,.02],[.5,.014],[.2,.01],[0,.009]].map(([x, y]) => new T.Vector2(x, y));
  const pgeo = new T.LatheGeometry(prof, 120);
  { const pa = pgeo.attributes.position, uv = pgeo.attributes.uv; for (let k = 0; k < pa.count; k++) { const x = pa.getX(k), z = pa.getZ(k), r = Math.hypot(x, z), f = r > 1e-6 ? Math.min(r, 1) / r : 0; uv.setXY(k, .5 + x * f * .49, .5 - z * f * .49); } uv.needsUpdate = true; pgeo.computeVertexNormals(); }
  const shTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"), q = g.createRadialGradient(64, 64, 20, 64, 64, 64); q.addColorStop(0, "rgba(0,0,0,.75)"); q.addColorStop(.7, "rgba(0,0,0,.5)"); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); })();
  const top = new T.DirectionalLight(0xfff4e0, .55); top.position.set(-2, 9, 4); scene.add(top);
  const pizzas = P.map((p, i) => {
    if (p.shape !== "disc") return null;
    const tx = loader.load(p.img); tx.encoding = T.sRGBEncoding; tx.anisotropy = 8;
    const m = new T.MeshStandardMaterial({ map: tx, roughness: .78, metalness: 0, transparent: true, alphaTest: .45 });
    const outer = new T.Group(), spin = new T.Group(), mesh = new T.Mesh(pgeo, m);
    const sh = new T.Mesh(new T.CircleGeometry(1.14, 48), new T.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false }));
    sh.rotation.x = -Math.PI / 2; sh.position.set(.06, -.07, .08); sh.renderOrder = -1;
    spin.add(mesh); outer.add(sh); outer.add(spin); scene.add(outer);
    return { outer, spin, m, sh, a: .6, lift: 0 };
  });
  if (pizzas.some(Boolean)) wheel.classList.add("gl");
  function updatePizzas() {
    pizzas.forEach((z, i) => {
      if (!z) return; const ps = POS[i];
      z.outer.visible = ps.o > .01;
      const isSel = i === sel; z.a += ((isSel ? .74 : .6) - z.a) * .08; z.lift += ((isSel ? 1 : 0) - z.lift) * .08;
      const [wx, wy] = toW(ps.x, ps.y - ps.size * .04 * z.lift), rad = ps.size * .5 * wpp * .96;
      z.outer.position.set(wx, wy, -.6 + z.lift * .4); z.outer.scale.setScalar(rad); z.outer.rotation.x = z.a;
      z.spin.rotation.y += .0025;
      z.m.color.setScalar(ps.b); z.m.opacity = ps.o; z.sh.material.opacity = ps.o * (1 - z.lift * .35);
    });
  }
  resize();
  return { resize, burst, add, remove: (ig) => leave((p) => p.ing === ig), clear: () => leave(), frame, toW };
}

function loop() {
  if (!down) { cur += (target - cur) * .14; if (Math.abs(target - cur) < .002) cur = target; }
  placeItems();
  const r = Math.round(cur); if (r !== settled && Math.abs(cur - r) < .08) onSettle(r);
  if (three && settled >= 0) {
    const d = items[settled].getBoundingClientRect(), sr = stage.getBoundingClientRect();
    const c = three.toW(d.left + d.width / 2 - sr.left, d.top + d.height / 2 - sr.top), c2 = three.toW(d.left - sr.left, 0);
    three.frame(c, Math.abs(c[0] - c2[0]), pointer ? three.toW(pointer.x, pointer.y) : null);
  }
  requestAnimationFrame(loop);
}
three = init3D();
new ResizeObserver(layout).observe(stage);
layout(); readHash(); cur = target; placeItems(); onSettle(target); loop();
setTimeout(() => { if (sel < 0) select(settled); }, 900);
}
