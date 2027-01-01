import { config, missingNames, SCOPES, COOKIE_ATTRS, GRAPH_VERSION } from "./_shared.js";

export async function onRequestGet({ env }) {
  const missing = missingNames(env);
  if (missing.length) {
    // Solo nombres de variables, jamas valores.
    return new Response(
      `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex,nofollow">` +
        `<title>Panel Meta — falta configurar</title>` +
        `<body style="font-family:system-ui;background:#05070d;color:#eef3ff;padding:32px">` +
        `<h1>Todavia falta configurar Cloudflare (vista previa)</h1>` +
        `<p>Faltan estas variables en el entorno <b>preview</b>: ${missing.join(", ")}.</p>` +
        `<p>El secreto se pega directo en Cloudflare, nunca por chat. Produccion no se toco.</p>` +
        `<p><a style="color:#9ec2ff" href="/panel-meta/">Volver al panel</a></p></body>`,
      { status: 503, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex, nofollow" } }
    );
  }
  const c = config(env);
  const state = crypto.randomUUID() + crypto.randomUUID();
  const url = new URL(`https://www.facebook.com/${GRAPH_VERSION}/dialog/oauth`);
  url.searchParams.set("client_id", c.appId);
  url.searchParams.set("redirect_uri", c.redirectUri);
  url.searchParams.set("state", state);
  url.searchParams.set("scope", SCOPES);
  url.searchParams.set("response_type", "code");
  return new Response(null, {
    status: 302,
    headers: {
      location: url.toString(),
      "cache-control": "no-store",
      "set-cookie": `meta_oauth_state=${encodeURIComponent(state)}; ${COOKIE_ATTRS}; Max-Age=600`,
    },
  });
}
