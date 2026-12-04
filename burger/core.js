/* Bull core: carrito + checkout por WhatsApp. Compartido por Burger Bull, Pizza Bull y Bull combinado. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => "$" + Math.round(n).toLocaleString("es-UY");
  let cfg = { key: "bull", wa: "59899000000", nombre: "Bull", envio: 90 };
  let cart = [];
  let mesa = null;

  function load() {
    try { cart = JSON.parse(localStorage.getItem(cfg.key + "-cart") || "[]"); } catch (e) { cart = []; }
  }
  function save() {
    try { localStorage.setItem(cfg.key + "-cart", JSON.stringify(cart)); } catch (e) {}
  }
  function readMesa() {
    const m = location.hash.match(/mesa-(\d+)/);
    mesa = m ? m[1] : mesa;
    document.documentElement.classList.toggle("en-mesa", !!mesa);
    const tag = $("#ck-mesa-tag");
    if (tag) tag.textContent = mesa ? "Mesa " + mesa : "";
  }

  function mount() {
    const wrap = document.createElement("div");
    wrap.innerHTML = `
<button class="ck-fab" id="ck-fab" aria-label="Ver pedido"><span>Tu pedido</span><b id="ck-count">0</b><i id="ck-fab-total">$0</i></button>
<div class="ck-scrim" id="ck-scrim"></div>
<aside class="ck-drawer" id="ck-drawer" aria-label="Pedido" aria-hidden="true">
  <header><h2>Tu pedido <small id="ck-mesa-tag"></small></h2><button class="ck-x" id="ck-close" aria-label="Cerrar">✕</button></header>
  <div class="ck-body">
    <ul class="ck-list" id="ck-list"></ul>
    <p class="ck-empty" id="ck-empty">Todavía no agregaste nada.</p>
    <form class="ck-form" id="ck-form" novalidate>
      <fieldset class="ck-modo"><legend>¿Cómo lo querés?</legend>
        <label><input type="radio" name="modo" value="retiro" checked><span>Retiro</span></label>
        <label><input type="radio" name="modo" value="delivery"><span>Delivery</span></label>
        <label class="solo-mesa"><input type="radio" name="modo" value="mesa"><span>En la mesa</span></label>
      </fieldset>
      <label class="ck-f">Nombre<input name="nombre" autocomplete="name" required placeholder="Tu nombre"></label>
      <label class="ck-f ck-dir">Dirección<input name="dir" autocomplete="street-address" placeholder="Calle, número, apto"></label>
      <fieldset class="ck-modo"><legend>Pago</legend>
        <label><input type="radio" name="pago" value="Efectivo" checked><span>Efectivo</span></label>
        <label><input type="radio" name="pago" value="Tarjeta / POS"><span>Tarjeta</span></label>
        <label><input type="radio" name="pago" value="Mercado Pago"><span>Mercado Pago</span></label>
      </fieldset>
      <label class="ck-f">Notas<input name="nota" placeholder="Sin sal, timbre roto, etc."></label>
      <div class="ck-tot"><span>Subtotal</span><b id="ck-sub">$0</b></div>
      <div class="ck-tot ck-env"><span>Envío</span><b id="ck-env">$0</b></div>
      <div class="ck-tot ck-big"><span>Total</span><b id="ck-total">$0</b></div>
      <a class="ck-send" id="ck-send" href="#" rel="noopener">Enviar pedido por WhatsApp</a>
      <p class="ck-small" id="ck-hint">Se abre WhatsApp con el pedido armado. Número de muestra.</p>
    </form>
  </div>
</aside>
<div class="ck-toast" id="ck-toast" role="status"></div>`;
    document.body.appendChild(wrap);
    $("#ck-fab").onclick = open;
    $("#ck-close").onclick = close;
    $("#ck-scrim").onclick = close;
    $("#ck-form").addEventListener("input", render);
    $("#ck-form").addEventListener("submit", (e) => e.preventDefault());
    $("#ck-list").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-k]");
      if (!b) return;
      const it = cart.find((x) => x.k === b.dataset.k);
      if (!it) return;
      it.q += +b.dataset.d;
      if (it.q <= 0) cart = cart.filter((x) => x !== it);
      save(); render();
    });
    $("#ck-send").addEventListener("click", (e) => {
      const f = $("#ck-form");
      if (!cart.length) { e.preventDefault(); toast("Agregá algo primero"); return; }
      if (!f.nombre.value.trim()) { e.preventDefault(); f.nombre.focus(); toast("Poné tu nombre"); return; }
      if (f.modo.value === "delivery" && !f.dir.value.trim()) { e.preventDefault(); f.dir.focus(); toast("Falta la dirección"); return; }
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  function totals() {
    const f = $("#ck-form");
    const sub = cart.reduce((a, x) => a + x.p * x.q, 0);
    const env = f && f.modo.value === "delivery" && sub ? cfg.envio : 0;
    return { sub, env, tot: sub + env };
  }

  function message() {
    const f = $("#ck-form");
    const t = totals();
    const modo = f.modo.value;
    let s = `Hola ${cfg.nombre}! Quiero hacer un pedido:\n\n`;
    let lastBrand = null;
    cart.forEach((x) => {
      if (x.b && x.b !== lastBrand) { s += `— ${x.b} —\n`; lastBrand = x.b; }
      s += `${x.q} x ${x.n}${x.d ? " (" + x.d + ")" : ""} … ${money(x.p * x.q)}\n`;
    });
    s += `\nSubtotal: ${money(t.sub)}`;
    if (t.env) s += `\nEnvío: ${money(t.env)}`;
    s += `\nTOTAL: ${money(t.tot)}\n\n`;
    s += modo === "mesa" ? `Pedido en MESA ${mesa}\n` : modo === "delivery" ? `Delivery a: ${f.dir.value}\n` : `Paso a retirar\n`;
    s += `Nombre: ${f.nombre.value}\nPago: ${f.pago.value}`;
    if (f.nota.value.trim()) s += `\nNotas: ${f.nota.value}`;
    return s;
  }

  function render() {
    const n = cart.reduce((a, x) => a + x.q, 0);
    const t = totals();
    $("#ck-count").textContent = n;
    $("#ck-fab-total").textContent = money(t.tot);
    $("#ck-fab").classList.toggle("on", n > 0);
    $("#ck-empty").hidden = n > 0;
    $("#ck-list").innerHTML = cart.map((x) => `
      <li>${x.img ? `<img src="${esc(x.img)}" alt="">` : `<span class="ck-dot"></span>`}
        <div><b>${esc(x.n)}</b>${x.d ? `<small>${esc(x.d)}</small>` : ""}${x.b ? `<em>${esc(x.b)}</em>` : ""}</div>
        <div class="ck-q"><button type="button" data-k="${esc(x.k)}" data-d="-1" aria-label="Quitar uno">−</button><span>${x.q}</span><button type="button" data-k="${esc(x.k)}" data-d="1" aria-label="Sumar uno">+</button></div>
        <strong>${money(x.p * x.q)}</strong></li>`).join("");
    const f = $("#ck-form");
    $("#ck-sub").textContent = money(t.sub);
    $("#ck-env").textContent = t.env ? money(t.env) : "—";
    $("#ck-total").textContent = money(t.tot);
    f.classList.toggle("is-delivery", f.modo.value === "delivery");
    $("#ck-send").href = "https://wa.me/" + cfg.wa + "?text=" + encodeURIComponent(message());
    if (window.BullHooks && window.BullHooks.render) window.BullHooks.render();
  }

  function open() {
    $("#ck-drawer").classList.add("open");
    $("#ck-scrim").classList.add("open");
    $("#ck-drawer").setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function close() {
    $("#ck-drawer").classList.remove("open");
    $("#ck-scrim").classList.remove("open");
    $("#ck-drawer").setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  let tt;
  function toast(m) {
    const el = $("#ck-toast");
    el.textContent = m; el.classList.add("on");
    clearTimeout(tt); tt = setTimeout(() => el.classList.remove("on"), 1800);
  }

  window.Bull = {
    money, esc, toast, open, close,
    init(o) {
      cfg = Object.assign(cfg, o);
      load(); mount(); readMesa();
      if (mesa) { const r = $('#ck-form input[value="mesa"]'); if (r) r.checked = true; }
      window.addEventListener("hashchange", () => { readMesa(); if (mesa) { const r = $('#ck-form input[value="mesa"]'); if (r) r.checked = true; } render(); });
      render();
    },
    add(item) {
      const k = [item.b || "", item.id, item.d || ""].join("|");
      const ex = cart.find((x) => x.k === k);
      if (ex) ex.q += item.q || 1;
      else cart.push({ k, n: item.n, d: item.d || "", p: item.p, q: item.q || 1, img: item.img || "", b: item.b || "" });
      save(); render();
      toast("Agregado: " + item.n);
      const fab = $("#ck-fab"); fab.classList.remove("bump"); void fab.offsetWidth; fab.classList.add("bump");
    },
    get mesa() { return mesa; },
    get cart() { return cart.map((x) => Object.assign({}, x)); },
    clear() { cart = []; save(); render(); }
  };
})();
