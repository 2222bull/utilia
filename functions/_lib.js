// Utilidades compartidas del panel: base de datos, sesiones y contraseñas.
// Requiere una base D1 vinculada al proyecto con el nombre DB.

export const DEMOS = { burger: "bull2026" }; // locales de demostración y su contraseña pública
// Clientes en prueba sin contraseña cargada en la base: solo se guarda el hash (el repo es público).
// Se reemplaza al crear la contraseña con /api/admin/pass.
export const PASSHASH = { desborde: "qrBD-adjTCeP9A6hTC2TBg$pWDRceASEzkupONt2Kqhzofj_5srWePHmC-6KXyaUxw" };

const enc = new TextEncoder();
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

export function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra } });
}

export async function db(env) {
  if (!env.DB) throw new Error("NO_DB");
  await env.DB.batch([
    env.DB.prepare("CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS locales (slug TEXT PRIMARY KEY, pass TEXT, ovr TEXT, updated INTEGER)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS photos (id TEXT PRIMARY KEY, slug TEXT, mime TEXT, data BLOB, status TEXT, created INTEGER)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, slug TEXT, mesa TEXT, items TEXT, total INTEGER, note TEXT, status TEXT, created INTEGER, updated INTEGER)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS calls (id TEXT PRIMARY KEY, slug TEXT, mesa TEXT, kind TEXT, status TEXT, created INTEGER)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS orders_slug ON orders (slug, created)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS calls_slug ON calls (slug, created)")
  ]);
  return env.DB;
}

async function secret(D) {
  const row = await D.prepare("SELECT v FROM kv WHERE k='secret'").first();
  if (row) return row.v;
  const v = b64(crypto.getRandomValues(new Uint8Array(32)));
  await D.prepare("INSERT OR IGNORE INTO kv (k, v) VALUES ('secret', ?)").bind(v).run();
  return (await D.prepare("SELECT v FROM kv WHERE k='secret'").first()).v;
}

async function hmac(key, msg) {
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64(await crypto.subtle.sign("HMAC", k, enc.encode(msg)));
}

export async function hashPass(pass, salt) {
  salt = salt || b64(crypto.getRandomValues(new Uint8Array(16)));
  const k = await crypto.subtle.importKey("raw", enc.encode(pass), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: 100000 }, k, 256);
  return salt + "$" + b64(bits);
}

export async function checkPass(D, slug, pass) {
  if (typeof pass !== "string" || !pass) return false;
  pass = pass.trim();
  const row = await D.prepare("SELECT pass FROM locales WHERE slug=?").bind(slug).first();
  if (row && row.pass) { const [salt] = row.pass.split("$"); return (await hashPass(pass, salt)) === row.pass; }
  if (PASSHASH[slug]) { const [salt] = PASSHASH[slug].split("$"); return (await hashPass(pass, salt)) === PASSHASH[slug]; }
  return DEMOS[slug] !== undefined && pass === DEMOS[slug];
}

export async function makeToken(D, slug) {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 30;
  const body = slug + "." + exp;
  return body + "." + (await hmac(await secret(D), body));
}

export async function readToken(D, request, slug) {
  const h = request.headers.get("authorization") || "";
  const t = h.startsWith("Bearer ") ? h.slice(7) : "";
  const [s, exp, sig] = t.split(".");
  if (!s || s !== slug || !exp || Date.now() > +exp) return false;
  return sig === (await hmac(await secret(D), s + "." + exp));
}

export const okSlug = (s) => /^[a-z0-9-]{2,40}$/.test(s || "");

export async function getOvr(D, slug) {
  const row = await D.prepare("SELECT ovr, updated FROM locales WHERE slug=?").bind(slug).first();
  return { ovr: row && row.ovr ? JSON.parse(row.ovr) : {}, updated: row ? row.updated : 0 };
}

export function isAdmin(env, request) {
  const k = env.ADMIN_KEY, h = request.headers.get("x-admin-key") || "";
  return !!k && k.length >= 12 && h === k;
}

export const newId = (n = 8) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => "abcdefghjkmnpqrstuvwxyz23456789"[b % 31]).join("");
export const okMesa = (m) => /^[0-9]{1,3}$/.test(String(m || ""));
