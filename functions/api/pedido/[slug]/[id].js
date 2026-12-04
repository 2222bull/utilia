// GET /api/pedido/<local>/<id>  (público) → estado del pedido para mostrarle al cliente
import { db, json, okSlug } from "../../../_lib.js";

export async function onRequestGet({ env, params }) {
  if (!okSlug(params.slug) || !/^[a-z0-9]{6,12}$/.test(params.id)) return json({ error: "No encontrado" }, 404);
  try {
    const r = await (await db(env)).prepare("SELECT status, mesa, updated FROM orders WHERE id=? AND slug=?").bind(params.id, params.slug).first();
    return r ? json(r) : json({ error: "No encontrado" }, 404);
  } catch (e) { return json({ error: "Error" }, 500); }
}
