// GET /api/menu/<local> → JavaScript con los cambios del panel: window.OVR = {...}
import { db, getOvr, okSlug } from "../../_lib.js";

export async function onRequestGet({ params, env }) {
  const slug = params.slug;
  const js = (o) => new Response("window.OVR=" + JSON.stringify(o).replace(/</g, "\\u003c") + ";", {
    headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "no-store" } });
  if (!okSlug(slug)) return js({});
  try {
    const D = await db(env);
    const { ovr } = await getOvr(D, slug);
    if (Array.isArray(ovr.newItems)) {
      const ids = ovr.newItems.map((x) => x.photo).filter(Boolean);
      const ok = new Set();
      for (const id of ids) { const r = await D.prepare("SELECT status FROM photos WHERE id=? AND slug=?").bind(id, slug).first(); if (r && r.status === "approved") ok.add(id); }
      ovr.newItems = ovr.newItems.filter((x) => x.photo && ok.has(x.photo)).map((x) => ({ ...x, img: "/api/img/" + x.photo }));
    }
    return js(ovr);
  } catch (e) { return js({}); }
}
