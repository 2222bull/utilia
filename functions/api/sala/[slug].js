// Pantalla del personal (con sesión del panel).
// GET → pedidos activos y llamados abiertos · POST { order, status } o { call } → actualizar
import { db, json, okSlug, readToken } from "../../_lib.js";

const FLOW = ["nuevo", "cocina", "listo", "entregado", "cancelado"];

async function guard(request, env, slug) {
  if (!okSlug(slug)) return [null, json({ error: "Local inválido" }, 400)];
  const D = await db(env);
  if (!(await readToken(D, request, slug))) return [null, json({ error: "Sesión vencida" }, 401)];
  return [D, null];
}

export async function onRequestGet({ request, env, params }) {
  try {
    const [D, err] = await guard(request, env, params.slug); if (err) return err;
    const since = Date.now() - 1000 * 60 * 60 * 12;
    const orders = (await D.prepare("SELECT id, mesa, items, total, note, status, created, updated FROM orders WHERE slug=? AND created>? AND (status NOT IN ('entregado','cancelado') OR updated>?) ORDER BY created")
      .bind(params.slug, since, Date.now() - 1000 * 60 * 20).all()).results.map((o) => ({ ...o, items: JSON.parse(o.items) }));
    const calls = (await D.prepare("SELECT id, mesa, kind, created FROM calls WHERE slug=? AND status='abierto' AND created>? ORDER BY created").bind(params.slug, since).all()).results;
    return json({ orders, calls, now: Date.now() });
  } catch (e) { return json({ error: "Error" }, 500); }
}

export async function onRequestPost({ request, env, params }) {
  try {
    const [D, err] = await guard(request, env, params.slug); if (err) return err;
    const b = await request.json();
    if (b.order && FLOW.includes(b.status)) await D.prepare("UPDATE orders SET status=?, updated=? WHERE id=? AND slug=?").bind(b.status, Date.now(), b.order, params.slug).run();
    else if (b.call) await D.prepare("UPDATE calls SET status='atendido' WHERE id=? AND slug=?").bind(b.call, params.slug).run();
    else return json({ error: "Nada para hacer" }, 400);
    return json({ ok: true });
  } catch (e) { return json({ error: "Error" }, 500); }
}
