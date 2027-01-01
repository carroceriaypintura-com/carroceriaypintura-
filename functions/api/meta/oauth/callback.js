import { config, missingNames, parseCookies, signStatus, COOKIE_ATTRS, GRAPH_VERSION } from "./_shared.js";

function back(params, clearState = true) {
  const headers = { location: `/panel-meta/?${params}`, "cache-control": "no-store" };
  if (clearState) headers["set-cookie"] = `meta_oauth_state=; ${COOKIE_ATTRS}; Max-Age=0`;
  return new Response(null, { status: 302, headers });
}

export async function onRequestGet({ request, env }) {
  if (missingNames(env).length) return back("error=config");
  const url = new URL(request.url);
  if (url.searchParams.get("error")) return back("error=cancelado");
  const code = url.searchParams.get("code") || "";
  const state = url.searchParams.get("state") || "";
  const cookieState = parseCookies(request).meta_oauth_state || "";
  if (!code || !state || state !== cookieState) return back("error=estado");

  const c = config(env);
  try {
    const tokenUrl = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/oauth/access_token`);
    tokenUrl.searchParams.set("client_id", c.appId);
    tokenUrl.searchParams.set("redirect_uri", c.redirectUri);
    tokenUrl.searchParams.set("client_secret", c.appSecret);
    tokenUrl.searchParams.set("code", code);
    const tokenRes = await fetch(tokenUrl);
    const tokenData = await tokenRes.json().catch(() => ({}));
    const accessToken = tokenData.access_token || "";
    if (!tokenRes.ok || !accessToken) return back("error=intercambio");

    // Solo lectura de nombres para confirmar la conexion. El token NO se
    // guarda ni se devuelve: se descarta al terminar esta funcion.
    const auth = { headers: { authorization: `Bearer ${accessToken}` } };
    const me = await (await fetch(`https://graph.facebook.com/${GRAPH_VERSION}/me?fields=id,name`, auth)).json().catch(() => ({}));
    const pages = await (await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/me/accounts?fields=id,name,instagram_business_account{id,username}&limit=10`, auth
    )).json().catch(() => ({}));
    const ads = await (await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/me/adaccounts?fields=id,name,account_status&limit=10`, auth
    )).json().catch(() => ({}));

    const payload = {
      connected: true,
      name: me.name || "Cuenta de Meta",
      pages: (pages.data || []).map((p) => ({
        name: p.name,
        instagram: p.instagram_business_account?.username || null,
      })),
      adAccounts: (ads.data || []).map((a) => ({ name: a.name, status: a.account_status })),
      at: new Date().toISOString(),
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
    };
    const signed = await signStatus(c.appSecret, payload);
    const res = back("conectado=1", false);
    res.headers.append("set-cookie", `meta_oauth_state=; ${COOKIE_ATTRS}; Max-Age=0`);
    res.headers.append("set-cookie", `meta_panel_status=${encodeURIComponent(signed)}; ${COOKIE_ATTRS}; Max-Age=${7 * 24 * 60 * 60}`);
    return res;
  } catch {
    return back("error=red");
  }
}
