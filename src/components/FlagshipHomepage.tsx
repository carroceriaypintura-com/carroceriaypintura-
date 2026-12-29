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
        {/* Pura tarjeta inclinada (sin flechas, sin 360, sin base), chiquita,
            sobre el UNICO video de fondo de la pagina (el video fijo de App.tsx).
            Transparente alrededor: el video se ve continuo detras de ella. */}
        <img src={TARJETA_TRANSPARENTE} width={1000} height={669} fetchPriority="high" className="w-[84%] max-w-md h-auto min-w-0 justify-self-center drop-shadow-[0_0_22px_rgba(56,189,248,0.45)] drop-shadow-[0_18px_35px_rgba(0,0,0,0.55)]"
          alt="Taller de Carrocería y Pintura. José Zazueta #16, Col. Los Encinos, Nogales. Lunes a sábado, 8 a 6. WhatsApp 631 132 2616." />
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
      <nav aria-label="Secciones del taller" className="taller-nav-grid max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 sm:grid-cols-4">
        <a href="#servicios" className="taller-btn"><Wrench aria-hidden="true" /><span>Servicios</span></a>
        <a href="#cotizador" className="taller-btn taller-btn-destacado"><Calculator aria-hidden="true" /><span>Cotizar</span></a>
        <a href="#redes-sociales" className="taller-btn"><Images aria-hidden="true" /><span>Videos y fotos</span></a>
        <a href="#ubicacion" className="taller-btn"><MapPin aria-hidden="true" /><span>Ubicación</span></a>
      </nav>
    </div>
  );
}
