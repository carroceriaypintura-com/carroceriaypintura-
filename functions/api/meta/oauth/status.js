import { config, missingNames, parseCookies, verifyStatus, json } from "./_shared.js";

export async function onRequestGet({ request, env }) {
  const c = config(env);
  const missing = missingNames(env);
  const payload = missing.length
    ? null
    : await verifyStatus(c.appSecret, parseCookies(request).meta_panel_status || "");
  return json({
    preview: true,
    configured: missing.length === 0,
    missing, // solo nombres, nunca valores
    redirectUri: c.redirectUri || null, // URL publica de regreso, no es secreto
    connected: Boolean(payload?.connected),
    name: payload?.name || null,
    pages: payload?.pages || [],
    adAccounts: payload?.adAccounts || [],
    connectedAt: payload?.at || null,
    whatsapp: "protegido: sigue solo en la app, sin conectar por API",
  });
}
