/* Servicio de sala del lado del cliente: en modo mesa (#mesa-N) el pedido va directo a la cocina,
   y aparecen los botones Llamar al mozo y Pedir la cuenta. Configurar con window.SALA = { slug }. */
(function () {
  const S = window.SALA; if (!S || !window.Bull) return;
  const $ = (q) => document.querySelector(q), API = "/api";
  const KEY = "sala-" + S.slug + "-orders";
  const LBL = { nuevo: "Recibido", cocina: "En cocina", listo: "¡Listo! Ya va para tu mesa", entregado: "Entregado", cancelado: "Cancelado" };
  const STEPS = ["nuevo", "cocina", "listo"];
  const css = document.createElement("style");
  css.textContent = `
.sl-bar{position:fixed;right:12px;top:70px;z-index:1000;display:flex;gap:8px}
.sl-bar button{border:0;border-radius:999px;padding:0 14px;min-height:44px;font:600 14px/1 system-ui,sans-serif;background:#111418;color:#fff;box-shadow:0 8px 20px -8px rgba(0,0,0,.5);cursor:pointer}
.sl-bar button.done{background:#1E7A4C}
.sl-track{position:fixed;left:12px;right:12px;top:124px;z-index:1001;max-width:440px;margin:0 auto;background:#fff;color:#111418;border-radius:18px;padding:14px 16px;box-shadow:0 16px 40px -12px rgba(0,0,0,.45);font:14px/1.4 system-ui,sans-serif}
.sl-track b{font-size:16px;display:block;margin-bottom:8px}
.sl-steps{display:flex;gap:6px}
.sl-steps i{flex:1;height:6px;border-radius:9px;background:#E2DED6}
.sl-steps i.on{background:#1E7A4C}
.sl-track small{display:block;margin-top:6px;color:#5A5F67}
.sl-track button{position:absolute;top:8px;right:10px;border:0;background:none;font-size:18px;cursor:pointer;width:36px;height:36px}
@media (min-width:900px){.sl-bar{top:auto;bottom:24px;left:24px;right:auto}.sl-track{left:24px;right:auto;top:auto;bottom:84px;width:380px}}`;
  document.head.appendChild(css);

  const enMesa = () => !!Bull.mesa;
  function post(path, body) {
    return fetch(API + path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
      .then((r) => r.json().then((j) => { if (!r.ok) throw new Error(j.error || "Error"); return j; }));
  }

  /* botón de enviar: en mesa va a la cocina */
  window.BullHooks = { render() {
    const f = $("#ck-form"), b = $("#ck-send"), h = $("#ck-hint"); if (!f || !b) return;
    const toKitchen = enMesa() && f.modo.value === "mesa";
    b.textContent = toKitchen ? "Enviar pedido a la cocina" : "Enviar pedido por WhatsApp";
    if (h) h.textContent = toKitchen ? "Llega directo a la cocina y al mozo. Pagás al final, como siempre." : "Se abre WhatsApp con el pedido armado. Número de muestra.";
    f.nombre.required = !toKitchen; f.nombre.closest("label").hidden = toKitchen;
  } };
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("#ck-send"); if (!b) return;
    const f = $("#ck-form"); if (!(enMesa() && f.modo.value === "mesa")) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const cart = Bull.cart; if (!cart.length) { Bull.toast("Agregá algo primero"); return; }
    if (b.dataset.busy) return; b.dataset.busy = 1; b.textContent = "Enviando…";
    try {
      const j = await post("/pedido/" + S.slug, { mesa: Bull.mesa, note: f.nota.value, items: cart.map((x) => ({ n: (x.b ? x.b + " · " : "") + x.n, d: x.d, q: x.q, p: x.p })) });
      const list = load(); list.push({ id: j.id, t: Date.now() }); save(list);
      Bull.clear(); f.nota.value = ""; Bull.close(); Bull.toast("¡Pedido enviado a la cocina!"); poll();
    } catch (er) { Bull.toast(er.message); }
    delete b.dataset.busy; window.BullHooks.render();
  }, true);

  /* llamar al mozo / pedir la cuenta */
  function bar() {
    let el = $(".sl-bar");
    if (!enMesa()) { if (el) el.remove(); return; }
    if (el) return;
    el = document.createElement("div"); el.className = "sl-bar";
    el.innerHTML = `<button type="button" data-k="mozo">Llamar al mozo</button><button type="button" data-k="cuenta">Pedir la cuenta</button>`;
    el.onclick = async (e) => {
      const b = e.target.closest("button"); if (!b || b.classList.contains("done")) return;
      try { await post("/llamar/" + S.slug, { mesa: Bull.mesa, kind: b.dataset.k }); b.classList.add("done");
        const t = b.textContent; b.textContent = b.dataset.k === "mozo" ? "Mozo avisado ✓" : "Cuenta pedida ✓";
        setTimeout(() => { b.classList.remove("done"); b.textContent = t; }, 60000); }
      catch (er) { Bull.toast(er.message); }
    };
    document.body.appendChild(el);
  }

  /* seguimiento del pedido */
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "[]").filter((x) => Date.now() - x.t < 1000 * 60 * 60 * 4); } catch (e) { return []; } }
  function save(l) { try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) {} }
  let timer;
  async function poll() {
    clearTimeout(timer);
    const list = load(); if (!list.length) { const t = $(".sl-track"); if (t) t.remove(); return; }
    const last = list[list.length - 1];
    try {
      const r = await fetch(API + "/pedido/" + S.slug + "/" + last.id); const j = await r.json();
      if (r.ok) show(j.status, list.length);
      if (j.status === "entregado" || j.status === "cancelado" || r.status === 404) { setTimeout(() => { save(list.filter((x) => x.id !== last.id)); const t = $(".sl-track"); if (t) t.remove(); }, 8000); return; }
    } catch (e) {}
    timer = setTimeout(poll, 5000);
  }
  function show(st, n) {
    let t = $(".sl-track");
    if (!t) { t = document.createElement("div"); t.className = "sl-track"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    const k = STEPS.indexOf(st);
    t.innerHTML = `<button type="button" aria-label="Ocultar">✕</button><b>Tu pedido: ${LBL[st] || st}</b>
      <div class="sl-steps">${STEPS.map((s, i) => `<i class="${i <= k || st === "entregado" ? "on" : ""}"></i>`).join("")}</div>
      <small>Mesa ${Bull.mesa || ""}${n > 1 ? " · " + n + " pedidos hoy" : ""}</small>`;
    t.querySelector("button").onclick = () => t.remove();
  }

  window.addEventListener("hashchange", bar);
  bar(); poll(); window.BullHooks.render();
})();
