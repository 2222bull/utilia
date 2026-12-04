// POST /api/pedido/<local>  (público, desde la mesa) { mesa, items:[{n,d,q,p}], note } → { id }
import { db, json, okSlug, okMesa, newId } from "../../../_lib.js";

export async function onRequestPost({ request, env, params }) {
  try {
    const slug = params.slug; if (!okSlug(slug)) return json({ error: "Local inválido" }, 400);
    const b = await request.json();
    if (!okMesa(b.mesa)) return json({ error: "Falta el número de mesa" }, 400);
    const items = (Array.isArray(b.items) ? b.items : []).slice(0, 40).map((x) => ({
      n: String(x.n || "").slice(0, 80), d: String(x.d || "").slice(0, 200), q: Math.max(1, Math.min(50, Math.round(+x.q || 1))), p: Math.max(0, Math.round(+x.p || 0)) })).filter((x) => x.n);
    if (!items.length) return json({ error: "El pedido está vacío" }, 400);
    const D = await db(env), now = Date.now();
    const recent = await D.prepare("SELECT COUNT(*) c FROM orders WHERE slug=? AND mesa=? AND created>?").bind(slug, String(b.mesa), now - 10 * 60000).first();
    if (recent && recent.c >= 8) return json({ error: "Demasiados pedidos seguidos desde esta mesa. Llamá al mozo." }, 429);
    const id = newId(), total = items.reduce((a, x) => a + x.p * x.q, 0);
    await D.prepare("INSERT INTO orders (id, slug, mesa, items, total, note, status, created, updated) VALUES (?, ?, ?, ?, ?, ?, 'nuevo', ?, ?)")
      .bind(id, slug, String(b.mesa), JSON.stringify(items), total, String(b.note || "").slice(0, 200), now, now).run();
    return json({ id });
  } catch (e) { return json({ error: "No se pudo enviar el pedido" }, 500); }
}
