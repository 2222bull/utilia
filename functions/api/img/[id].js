// GET /api/img/<id> → la foto subida desde el panel
import { db } from "../../_lib.js";

export async function onRequestGet({ env, params }) {
  if (!/^p[\w]{8,40}$/.test(params.id)) return new Response("No encontrada", { status: 404 });
  try {
    const D = await db(env);
    const r = await D.prepare("SELECT mime, data FROM photos WHERE id=?").bind(params.id).first();
    if (!r) return new Response("No encontrada", { status: 404 });
    return new Response(new Uint8Array(r.data), { headers: { "content-type": r.mime, "cache-control": "public, max-age=31536000, immutable" } });
  } catch (e) { return new Response("Error", { status: 500 }); }
}
