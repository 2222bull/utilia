// POST /api/photo/<local>  (con sesión) { data: "data:image/webp;base64,..." } → { id, status }
import { db, readToken, json, okSlug, DEMOS } from "../../_lib.js";

export async function onRequestPost({ request, env, params }) {
  try {
    const slug = params.slug; if (!okSlug(slug)) return json({ error: "Local inválido" }, 400);
    const D = await db(env);
    if (!(await readToken(D, request, slug))) return json({ error: "Sesión vencida" }, 401);
    const { data } = await request.json();
    const m = /^data:(image\/(?:webp|jpeg|png));base64,([A-Za-z0-9+/=]+)$/.exec(data || "");
    if (!m) return json({ error: "Formato de imagen no válido" }, 400);
    const bin = Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0));
    if (bin.length > 900000) return json({ error: "La foto pesa demasiado" }, 413);
    const id = "p" + crypto.randomUUID().replace(/-/g, "").slice(0, 20);
    const status = DEMOS[slug] !== undefined ? "approved" : "pending";
    await D.prepare("INSERT INTO photos (id, slug, mime, data, status, created) VALUES (?, ?, ?, ?, ?, ?)").bind(id, slug, m[1], bin, status, Date.now()).run();
    return json({ id, status });
  } catch (e) { return json({ error: "No se pudo subir la foto" }, 500); }
}
