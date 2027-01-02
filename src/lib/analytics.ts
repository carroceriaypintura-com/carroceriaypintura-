// Eventos de conversión. Se publican en dataLayer y Cloudflare Zaraz
// (compatibilidad con dataLayer) los reparte a GA4 y Meta.
// La medición nunca debe romper el sitio.

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function pushDataLayer(event: Record<string, unknown>) {
  try {
    if (typeof window === 'undefined') return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(event);
  } catch {
    // La medición nunca debe romper el sitio.
  }
}

/** El visitante envió una cotización desde el cotizador. */
export function trackLead(serviceId: string, valueMxn: number) {
  pushDataLayer({ event: 'generate_lead', service: serviceId, value: valueMxn, currency: 'MXN' });
}

/** El visitante tocó un botón de WhatsApp. `source` indica desde dónde. */
export function trackWhatsAppClick(source: string) {
  pushDataLayer({ event: 'whatsapp_click', source });
}
