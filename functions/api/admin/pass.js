// Solo Douglas: POST { slug, password } → crea o cambia la contraseña del panel de un local.
import { db, json, isAdmin, hashPass, okSlug } from "../../_lib.js";

export async function onRequestPost({ request, env }) {
  if (!isAdmin(env, request)) return json({ error: "No autorizado" }, 401);
  const { slug, password } = await request.json();
  if (!okSlug(slug) || typeof password !== "string" || password.length < 8) return json({ error: "Local o contraseña inválidos (mínimo 8 caracteres)" }, 400);
  const D = await db(env), h = await hashPass(password);
  await D.prepare("INSERT INTO locales (slug, pass, updated) VALUES (?, ?, ?) ON CONFLICT(slug) DO UPDATE SET pass=excluded.pass").bind(slug, h, Date.now()).run();
  return json({ ok: true });
}
