import { Wrench, Images, MapPin, Calculator, Navigation, Phone, Clock, CalendarCheck, Box } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content';
import { useEffect, useState } from 'react';

export default function FlagshipHomepage() {
  const hoursWeekday = BUSINESS_INFO.hoursWeekday;
  // La tarjeta (imagen grande) se carga aparte del JS inicial para que
  // la portada pinte primero; es el mismo archivo de siempre, sin redibujar.
  const [tarjeta, setTarjeta] = useState('');
  useEffect(() => {
    let alive = true;
    import('../data/tarjetaTransparente').then((m) => { if (alive) setTarjeta(m.TARJETA_TRANSPARENTE); });
    return () => { alive = false; };
  }, []);
  return (
    <div className="bg-carbon-weave-glass">
      <section id="inicio" aria-labelledby="home-title" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-10 grid lg:grid-cols-2 gap-5 sm:gap-6 items-center">
        <div className="space-y-4">
          <p className="text-xs font-semibold tracking-widest text-amber-300 uppercase">Carrocería · Pintura · Detallado</p>
          <h1 id="home-title" className="font-serif-luxury text-[30px] leading-tight sm:text-5xl lg:text-6xl font-bold">Brillo que se nota.<br />Trabajo que responde.</h1>
          <div className="flex flex-wrap gap-3 pt-1">
            <a data-origen="agendar_cita" href="https://wa.me/526311322616?text=Hola%2C%20quiero%20agendar%20una%20cita%20en%20el%20taller" target="_blank" rel="noopener noreferrer" className="hero-btn hero-btn-azul"><CalendarCheck aria-hidden="true" />Agendar Cita</a>
            <a href="#redes-sociales" className="hero-btn hero-btn-carbono"><Box aria-hidden="true" />Ver Trabajos</a>
          </div>
        </div>
        {/* Tarjeta HORIZONTAL de Diego, reducida un poco, con efecto 3D
            (perspectiva + inclinacion + flotacion suave), sobre el UNICO
            video de fondo de la pagina (el video fijo de App.tsx).
            Fondo oscuro transparente: ese video se ve a traves de ella. */}
        <style>{`
          .tarjeta-3d-wrap{perspective:1100px;justify-self:center;width:86%;max-width:28rem;min-width:0}
          .tarjeta-3d{display:block;width:100%;height:auto;border-radius:18px;
            transform:rotateY(-9deg) rotateX(4deg);
            transform-style:preserve-3d;will-change:transform;
            filter:saturate(1.45) contrast(1.1) brightness(1.06) drop-shadow(0 0 30px rgba(47,123,255,.8)) drop-shadow(0 24px 35px rgba(0,0,0,.6));
            animation:tarjeta3dFlota 6s ease-in-out infinite}
          @keyframes tarjeta3dFlota{
            0%,100%{transform:rotateY(-9deg) rotateX(4deg) translateY(0)}
            50%{transform:rotateY(-5deg) rotateX(2deg) translateY(-8px)}}
          .hero-btn{display:inline-flex;align-items:center;gap:.55rem;padding:.85rem 1.6rem;border-radius:16px;font-weight:700;font-size:1rem;color:#fff;text-decoration:none;box-shadow:0 10px 24px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.25);transition:transform .2s ease,filter .2s ease}
          .hero-btn:hover{transform:translateY(-2px);filter:brightness(1.1)}
          .hero-btn svg{width:22px;height:22px}
          .hero-btn-azul{background:linear-gradient(180deg,#2f7bff,#0047d6);border:1px solid #7fb3ff;box-shadow:0 10px 28px rgba(47,123,255,.55),inset 0 1px 0 rgba(255,255,255,.35)}
          .hero-btn-rojo{background:linear-gradient(180deg,#f43f3f,#c40000);border:1px solid rgba(255,160,160,.7);box-shadow:0 10px 28px rgba(220,38,38,.5),inset 0 1px 0 rgba(255,255,255,.35)}
          .hero-btn-carbono{background:repeating-linear-gradient(45deg,#1a1d22 0 6px,#121418 6px 12px),repeating-linear-gradient(-45deg,#1a1d22 0 6px,#121418 6px 12px);border:2px solid #e11d2e;box-shadow:0 10px 28px rgba(47,123,255,.35),inset 0 1px 0 rgba(255,255,255,.2)}
          .hero-btn-pill{border-radius:999px;flex:1;justify-content:center;min-width:10rem}
          @media (max-width:640px){
            .hero-btn{gap:.4rem;padding:.55rem .9rem;border-radius:12px;font-size:.85rem;line-height:1.15;white-space:nowrap}
            .hero-btn svg{width:18px;height:18px;flex:none}
            .hero-btn-pill{min-width:0;padding:.6rem .45rem}
          }
          @media (prefers-reduced-motion:reduce){.tarjeta-3d{animation:none}}
        `}</style>
        <div className="tarjeta-3d-wrap">
          <img src={tarjeta || undefined} width={1498} height={998} fetchPriority="high" className="tarjeta-3d"
            alt="Taller de Carrocería y Pintura. José Zazueta #16, Col. Los Encinos, Nogales. Lunes a sábado, 8 a 6. WhatsApp 631 132 2616." />
        </div>
      </section>
      <section id="ubicacion" aria-labelledby="location-title" className="border-y border-white/10 glass-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid md:grid-cols-2 gap-5 items-center">
          <div className="space-y-3">
            <h2 id="location-title" className="text-xl sm:text-2xl font-bold flex items-center gap-2"><MapPin className="text-rose-400" aria-hidden="true" />Visítanos en Nogales</h2>
            <address className="not-italic text-sm text-neutral-300">{BUSINESS_INFO.address}<br />{BUSINESS_INFO.city}</address>
            <p className="text-xs text-neutral-400 flex items-center gap-2"><Clock className="w-4 h-4 shrink-0" aria-hidden="true" />{hoursWeekday}</p>
            <div className="flex flex-wrap gap-2">
              <a href={BUSINESS_INFO.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="hero-btn hero-btn-azul hero-btn-pill"><Navigation aria-hidden="true" />Cómo llegar</a>
              <a href={`tel:${BUSINESS_INFO.phoneCall}`} className="hero-btn hero-btn-rojo hero-btn-pill"><Phone aria-hidden="true" />Llamar al taller</a>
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
