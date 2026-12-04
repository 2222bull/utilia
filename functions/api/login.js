// POST /api/login  { slug, password } → { token }
import { db, checkPass, makeToken, json, okSlug, DEMOS } from "../_lib.js";

export async function onRequestPost({ request, env }) {
  try {
    const { slug, password } = await request.json();
    if (!okSlug(slug)) return json({ error: "Local inválido" }, 400);
    const D = await db(env);
    if (!(await checkPass(D, slug, password))) return json({ error: "Contraseña incorrecta" }, 401);
    return json({ token: await makeToken(D, slug), demo: DEMOS[slug] !== undefined });
  } catch (e) { return json({ error: e.message === "NO_DB" ? "Falta conectar la base de datos" : "Error" }, 500); }
}
