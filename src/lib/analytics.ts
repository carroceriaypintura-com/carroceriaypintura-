// Eventos de conversión: Meta Pixel y GA4 (a través de Cloudflare Zaraz).
// La medición nunca debe romper el sitio: si el Pixel o el dataLayer
// no están cargados, estas funciones simplemente no hacen nada.

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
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

function trackFbq(eventName: string, params?: Record<string, unknown>) {
  try {
    if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
    window.fbq('track', eventName, params);
  } catch {
    // La medición nunca debe romper el sitio.
  }
}

/** El visitante envió una cotización desde el cotizador. */
export function trackLead(serviceId: string, valueMxn: number) {
  trackFbq('Lead', { content_name: serviceId, value: valueMxn, currency: 'MXN' });
  pushDataLayer({ event: 'generate_lead', service: serviceId, value: valueMxn, currency: 'MXN' });
}

/** El visitante tocó un botón de WhatsApp. `source` indica desde dónde. */
export function trackWhatsAppClick(source: string) {
  trackFbq('Contact', { content_name: `whatsapp_${source}` });
  pushDataLayer({ event: 'whatsapp_click', source });
}

/** El visitante tocó un botón para llamar. */
export function trackPhoneClick(source: string) {
  trackFbq('Contact', { content_name: `llamada_${source}` });
  pushDataLayer({ event: 'phone_click', source });
}

/**
 * Mide en un solo lugar todos los enlaces de llamada y WhatsApp.
 * El cotizador se excluye: ya cuenta como Lead.
 */
export function trackContactLinks() {
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest?.('a[href^="tel:"], a[href*="wa.me/"]');
    if (!link || link.closest('#cotizador')) return;
    const area = link.closest<HTMLElement>('[data-origen], header, footer, section[id]');
    const source = area?.dataset.origen || area?.id || area?.tagName.toLowerCase() || 'otro';
    if (link.getAttribute('href')!.startsWith('tel:')) trackPhoneClick(source);
    else trackWhatsAppClick(source);
  }, true);
}
