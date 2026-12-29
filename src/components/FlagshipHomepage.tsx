import { Wrench, Images, MapPin, Calculator, Navigation, Phone, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content';
import { TARJETA_TRANSPARENTE } from '../data/tarjetaTransparente';

export default function FlagshipHomepage() {
  const hoursWeekday = BUSINESS_INFO.hoursWeekday;
  return (
    <div className="bg-carbon-weave-glass">
      <section id="inicio" aria-labelledby="home-title" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-10 grid lg:grid-cols-2 gap-5 sm:gap-6 items-center">
        <div className="space-y-4">
          <p className="text-xs font-semibold tracking-widest text-amber-300 uppercase">Carrocería · Pintura · Detallado</p>
          <h1 id="home-title" className="font-serif-luxury text-[30px] leading-tight sm:text-5xl lg:text-6xl font-bold">Brillo que se nota.<br />Trabajo que responde.</h1>
          <p className="text-sm text-neutral-300">Tu taller en Los Encinos, Nogales.</p>
        </div>
        <div className="relative w-full max-w-xl min-w-0 justify-self-center overflow-hidden rounded-[2.8%/4.9%]">
          <video className="absolute inset-0 h-full w-full object-cover" src="/assets/media-local/videos/promo-nogales-jeep-remolque-recortado.mp4" autoPlay muted loop playsInline aria-hidden="true" />
          <img src={TARJETA_TRANSPARENTE} width={1072} height={617} fetchPriority="high" className="relative w-full h-auto" alt="Taller de Carrocería y Pintura. José Zazueta #16, Col. Los Encinos, Nogales. Lunes a sábado, 8 a 6. WhatsApp 631 132 2616." />
        </div>
      </section>
      <section id="ubicacion" aria-labelledby="location-title" className="border-y border-white/10 glass-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid md:grid-cols-2 gap-5 items-center">
          <div className="space-y-3">
            <h2 id="location-title" className="text-xl sm:text-2xl font-bold flex items-center gap-2"><MapPin className="text-rose-400" aria-hidden="true" />Visítanos en Nogales</h2>
            <address className="not-italic text-sm text-neutral-300">{BUSINESS_INFO.address}<br />{BUSINESS_INFO.city}</address>
            <p className="text-xs text-neutral-400 flex items-center gap-2"><Clock className="w-4 h-4 shrink-0" aria-hidden="true" />{hoursWeekday}</p>
            <div className="flex flex-wrap gap-2">
              <a href={BUSINESS_INFO.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="action-pill svc-btn"><Navigation aria-hidden="true" />Cómo llegar</a>
              <a href={`tel:${BUSINESS_INFO.phoneCall}`} className="action-pill svc-btn"><Phone aria-hidden="true" />Llamar</a>
            </div>
          </div>
          <iframe title="Mini mapa del taller en Los Encinos, Nogales" src="https://maps.google.com/maps?q=31.2988874,-110.9549794&z=16&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="w-full h-48 sm:h-56 rounded-2xl border border-white/15" />
        </div>
      </section>
      <nav aria-label="Secciones del taller" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
        <a href="#servicios" className="action-pill svc-btn"><Wrench aria-hidden="true" />Servicios</a>
        <a href="#cotizador" className="action-pill svc-btn"><Calculator aria-hidden="true" />Cotizar</a>
        <a href="#redes-sociales" className="action-pill svc-btn"><Images aria-hidden="true" />Videos y fotos</a>
        <a href="#ubicacion" className="action-pill svc-btn"><MapPin aria-hidden="true" />Ubicación</a>
      </nav>
    </div>
  );
}
