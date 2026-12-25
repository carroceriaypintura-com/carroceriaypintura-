// Worker espejo del sitio: sirve los archivos del repo (dist) y pasa /api/*
// al sitio principal en Pages, donde viven cotizador y webhook.
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      const target = new URL(url.pathname + url.search, 'https://www.carroceriaypintura.com');
      return fetch(new Request(target, request));
    }
    return new Response('Not found', { status: 404 });
  },
};
