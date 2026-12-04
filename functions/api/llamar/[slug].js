// POST /api/llamar/<local>  (público) { mesa, kind: "mozo" | "cuenta" } → avisa al personal
import { db, json, okSlug, okMesa, newId } from "../../_lib.js";

export async function onRequestPost({ request, env, params }) {
  try {
    const slug = params.slug; if (!okSlug(slug)) return json({ error: "Local inválido" }, 400);
    const { mesa, kind } = await request.json();
    if (!okMesa(mesa) || !["mozo", "cuenta"].includes(kind)) return json({ error: "Datos inválidos" }, 400);
    const D = await db(env), now = Date.now();
    const open = await D.prepare("SELECT id FROM calls WHERE slug=? AND mesa=? AND kind=? AND status='abierto'").bind(slug, String(mesa), kind).first();
    if (open) return json({ ok: true, already: true });
    await D.prepare("INSERT INTO calls (id, slug, mesa, kind, status, created) VALUES (?, ?, ?, ?, 'abierto', ?)").bind(newId(), slug, String(mesa), kind, now).run();
    return json({ ok: true });
  } catch (e) { return json({ error: "No se pudo avisar" }, 500); }
}
