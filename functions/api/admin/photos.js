// Solo Douglas (header x-admin-key = variable ADMIN_KEY del proyecto).
// GET → fotos pendientes · POST { id, status: "approved" | "rejected" }
import { db, json, isAdmin } from "../../_lib.js";

export async function onRequestGet({ request, env }) {
  if (!isAdmin(env, request)) return json({ error: "No autorizado" }, 401);
  const D = await db(env);
  return json((await D.prepare("SELECT id, slug, status, created FROM photos WHERE status='pending' ORDER BY created").all()).results);
}
export async function onRequestPost({ request, env }) {
  if (!isAdmin(env, request)) return json({ error: "No autorizado" }, 401);
  const { id, status } = await request.json();
  if (!["approved", "rejected"].includes(status)) return json({ error: "Estado inválido" }, 400);
  await (await db(env)).prepare("UPDATE photos SET status=? WHERE id=?").bind(status, id).run();
  return json({ ok: true });
}
