// Vista previa privada OAuth Meta <-> Cloudflare.
// Reglas: ningun secreto ni token sale en respuestas, cookies ni logs.
// El token de Meta se usa solo en el servidor durante el callback y se descarta.
export const GRAPH_VERSION = "v22.0";
// Solo lectura en esta vista previa. WhatsApp queda fuera a proposito:
// el numero principal sigue solo en la app del celular, sin tocarlo por API.
export const SCOPES = [
  "public_profile",
  "pages_show_list",
  "pages_read_engagement",
  "read_insights",
  "instagram_basic",
  "ads_read",
  "business_management",
].join(",");

export function config(env) {
  return {
    appId: env.META_APP_ID || "",
    appSecret: env.META_APP_SECRET || "",
    redirectUri: env.META_OAUTH_REDIRECT_URI || "",
  };
}
export function missingNames(env) {
  const c = config(env);
  const m = [];
  if (!c.appId) m.push("META_APP_ID");
  if (!c.appSecret) m.push("META_APP_SECRET");
  if (!c.redirectUri) m.push("META_OAUTH_REDIRECT_URI");
  return m;
}
export function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex, nofollow",
      ...extraHeaders,
    },
  });
}
export function parseCookies(request) {
  const out = {};
  for (const part of (request.headers.get("cookie") || "").split(";")) {
    const i = part.indexOf("=");
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}
const enc = new TextEncoder();
function b64url(bytes) {
  let s = "";
  for (const b of new Uint8Array(bytes)) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function fromB64url(s) {
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  const bin = atob(s);
  return Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
}
async function hmacKey(secret) {
  return crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}
// Cookie de estado firmada: solo nombres/estado, nunca el token.
export async function signStatus(secret, payload) {
  const body = b64url(enc.encode(JSON.stringify(payload)));
  const key = await hmacKey(secret);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(body));
  return `${body}.${b64url(sig)}`;
}
export async function verifyStatus(secret, value) {
  if (!secret || !value || !value.includes(".")) return null;
  const [body, sig] = value.split(".");
  try {
    const key = await hmacKey(secret);
    const ok = await crypto.subtle.verify("HMAC", key, fromB64url(sig), enc.encode(body));
    if (!ok) return null;
    const payload = JSON.parse(new TextDecoder().decode(fromB64url(body)));
    if (!payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}
export const COOKIE_ATTRS = "Path=/; HttpOnly; Secure; SameSite=Lax";
