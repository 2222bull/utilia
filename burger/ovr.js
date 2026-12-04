/* Aplica los cambios que el local hizo en su panel (window.OVR) sobre la carta base (window.C3).
   Si el panel no respondió, la carta queda como está. */
(function () {
  const C = window.C3, O = window.OVR || {};
  if (!C) return;
  const off = new Set(O.ingOff || []), ITEMS = O.items || {}, EXT = O.extras || {};
  // extras: precio nuevo, o fuera si el extra o su ingrediente no hay hoy
  C.extras = (C.extras || []).filter((e) => !(EXT[e.k] && EXT[e.k].off) && !off.has(e.k))
    .map((e) => (EXT[e.k] && EXT[e.k].$ != null ? Object.assign({}, e, { $: EXT[e.k].$ }) : e));
  C.items = C.items.filter((p) => !(ITEMS[p.id] && ITEMS[p.id].hidden)).map((p) => {
    const o = ITEMS[p.id] || {}, q = Object.assign({}, p);
    if (o.n) q.n = o.n;
    if (o.d) q.d = o.d;
    if (o.p != null && p.sizes && p.sizes.length) { const base = p.sizes[0].$; q.sizes = p.sizes.map((s) => Object.assign({}, s, { $: o.p + (s.$ - base) })); }
    const sin = (p.ing || []).filter((k) => off.has(k));
    if (sin.length) {
      q.ing = p.ing.filter((k) => !off.has(k));
      q.d = (q.d || "") + " Hoy sin " + sin.map((k) => (C.ING[k] ? C.ING[k].n.toLowerCase() : k)).join(", ") + ".";
    }
    if (o.off) { q.soldOut = true; q.tag = "Agotado hoy"; }
    return q;
  });
  // productos nuevos cargados desde el panel (con foto aprobada)
  (O.newItems || []).forEach((x) => {
    const burger = x.c === "burgers";
    C.items.push({ id: x.id, c: x.c || (C.cats[0] && C.cats[0].c), n: x.n, d: x.d, img: x.img, shape: "free", ing: [], noExtras: true, tag: x.off ? "Agotado hoy" : "Nuevo", soldOut: !!x.off,
      sizes: burger ? [{ n: "Sola", d: "la burger", $: x.p }, { n: "Combo", d: "+ papas y bebida", $: x.p + 190 }] : [{ n: "Porción", d: "", $: x.p }] });
  });
})();
