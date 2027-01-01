import { COOKIE_ATTRS, json } from "./_shared.js";

export async function onRequestPost() {
  return json({ ok: true }, 200, {
    "set-cookie": `meta_panel_status=; ${COOKIE_ATTRS}; Max-Age=0`,
  });
}
