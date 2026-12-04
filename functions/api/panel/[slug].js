// GET/PUT/DELETE /api/panel/<local>  (con sesión) → leer, guardar o restaurar los cambios de la carta
import { db, readToken, getOvr, json, okSlug } from "../../_lib.js";

const MAX = 150000;
const str = (v, n) => (typeof v === "string" ? v.slice(0, n) : undefined);
const num = (v) => (typeof v === "number" && isFinite(v) && v >= 0 && v < 1e7 ? Math.round(v) : undefined);

function clean(o) {
  const out = { items: {}, ingOff: [], extras: {}, newItems: [] };
  for (const [id, x] of Object.entries(o.items || {}).slice(0, 300)) {
    if (!/^[\w-]{1,40}$/.test(id) || !x) continue;
    out.items[id] = { n: str(x.n, 80), d: str(x.d, 400), p: num(x.p), off: !!x.off, hidden: !!x.hidden };
  }
  out.ingOff = (Array.isArray(o.ingOff) ? o.ingOff : []).filter((k) => /^[\w-]{1,40}$/.test(k)).slice(0, 200);
  for (const [k, x] of Object.entries(o.extras || {}).slice(0, 100)) {
    if (!/^[\w-]{1,40}$/.test(k) || !x) continue;
    out.extras[k] = { $: num(x.$), off: !!x.off };
  }
  out.newItems = (Array.isArray(o.newItems) ? o.newItems : []).slice(0, 60).map((x) => ({
    id: /^n[\w-]{1,40}$/.test(x.id) ? x.id : "n" + Date.now(), c: str(x.c, 30) || "", n: str(x.n, 80) || "Producto", d: str(x.d, 400) || "",
    p: num(x.p) || 0, photo: /^[\w-]{8,40}$/.test(x.photo || "") ? x.photo : "", off: !!x.off }));
  return out;
}

async function guard(request, env, slug) {
  if (!okSlug(slug)) return [null, json({ error: "Local inválido" }, 400)];
  const D = await db(env);
  if (!(await readToken(D, request, slug))) return [null, json({ error: "Sesión vencida" }, 401)];
  return [D, null];
}

export async function onRequestGet({ request, env, params }) {
  try {
    const [D, err] = await guard(request, env, params.slug); if (err) return err;
    const { ovr, updated } = await getOvr(D, params.slug);
    const photos = (await D.prepare("SELECT id, status FROM photos WHERE slug=?").bind(params.slug).all()).results;
    return json({ ovr, updated, photos });
  } catch (e) { return json({ error: "Error" }, 500); }
}

export async function onRequestPut({ request, env, params }) {
  try {
    const [D, err] = await guard(request, env, params.slug); if (err) return err;
    const txt = await request.text(); if (txt.length > MAX) return json({ error: "Demasiados datos" }, 413);
    const ovr = clean(JSON.parse(txt).ovr || {}), now = Date.now();
    await D.prepare("INSERT INTO locales (slug, ovr, updated) VALUES (?, ?, ?) ON CONFLICT(slug) DO UPDATE SET ovr=excluded.ovr, updated=excluded.updated")
      .bind(params.slug, JSON.stringify(ovr), now).run();
    return json({ ok: true, updated: now });
  } catch (e) { return json({ error: "No se pudo guardar" }, 500); }
}

export async function onRequestDelete({ request, env, params }) {
  try {
    const [D, err] = await guard(request, env, params.slug); if (err) return err;
    await D.prepare("UPDATE locales SET ovr=NULL, updated=? WHERE slug=?").bind(Date.now(), params.slug).run();
    return json({ ok: true });
  } catch (e) { return json({ error: "Error" }, 500); }
}
