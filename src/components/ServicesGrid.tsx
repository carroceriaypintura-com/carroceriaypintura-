import { MessageCircle, ShieldCheck, Wrench } from 'lucide-react';
import { Language } from '../types';
import { BUSINESS_INFO } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { trackWhatsAppClick } from '../lib/analytics';

interface ServicesGridProps {
  lang: Language;
}

// Textos de la sección de Servicios aprobados para vista previa (2026-12-14).
// Fotos reales de trabajos del taller, ya existentes en el sitio.
const CATEGORIES = [
  {
    title: 'Carrocería y Pintura Automotriz',
    services: [
      {
        title: 'Enderezado y sacado de golpes',
        desc: 'Eliminamos abolladuras e impactos en la lámina mediante técnicas de precisión que conservan, siempre que es posible, la pintura original de tu auto.',
        img: '/assets/workshop/camaro-gris-choque-reparado.jpg',
        alt: 'Camaro gris — choque y reparado en el taller',
      },
      {
        title: 'Repintado de piezas',
        desc: 'Igualamos el color exacto de fábrica en paneles individuales —como puertas, cofre, facias o alerones— para reparar daños localizados sin pintar todo el vehículo.',
        img: '/assets/workshop/malibu-rojo-antes-despues.jpg',
        alt: 'Malibú rojo — antes y después del repintado',
      },
      {
        title: 'Baño de pintura completo',
        desc: 'Renovamos por completo la apariencia de tu auto en cabina controlada, aplicando un acabado uniforme, resistente y de brillo duradero.',
        img: '/assets/workshop/cruze-rojo-blanco.jpg',
        alt: 'Cruze rojo repintado en blanco',
      },
      {
        title: 'Restauración automotriz',
        desc: 'Devolvemos su estética original a autos clásicos, de colección o con desgaste severo mediante un proceso integral de lámina, pintura y detalles exteriores e interiores.',
        img: '/assets/workshop/camaro-blanco-franjas-rojas.jpg',
        alt: 'Camaro blanco con franjas rojas — antes y después',
      },
    ],
  },
  {
    title: 'Detallado y Estética Vehicular',
    services: [
      {
        title: 'Pulido de carrocería',
        desc: 'Eliminamos rayones superficiales y marcas de lavado para recuperar el brillo natural de la pintura.',
        img: '/assets/workshop/pulido-hellcat.jpg',
        alt: 'Pulido de vehículo negro en el taller',
      },
      {
        title: 'Corrección de pintura',
        desc: 'Tratamos a fondo defectos visibles, marcas circulares y opacidad por el sol mediante un proceso por etapas que sella y protege el acabado.',
        img: '/assets/workshop/pulido-bmw.jpg',
        alt: 'Pulido de BMW negro con equipo de corrección',
      },
      {
        title: 'Pulido de faros',
        desc: 'Restauramos la transparencia de los faros opacos o amarillentos para mejorar tu visibilidad al conducir de noche y rejuvenecer el frente de tu vehículo.',
        img: '/assets/workshop/sorento-blanca-antes-despues.jpg',
        alt: 'Kia Sorento blanca — faro y defensa antes y después',
      },
      {
        title: 'Lavado interior profundo',
        desc: 'Limpiamos y desinfectamos tapicería, alfombras, plásticos y cristales para entregarte un interior fresco e impecable.',
        img: '/assets/workshop/accord-interior-antes-despues.jpg',
        alt: 'Interior del Honda Accord — antes y después',
      },
      {
        title: 'Lavado de motor',
        desc: 'Desengrasamos el compartimento del motor con productos seguros para los componentes eléctricos, mejorando su presentación y facilitando la detección oportuna de fugas.',
        img: '/assets/workshop/silverado-blanca-cofre-abierto.jpg',
        alt: 'Silverado blanca con el cofre abierto en el taller',
      },
    ],
  },
  {
    title: 'Protección Especializada',
    services: [
      {
        title: 'Protección antiderrapante para caja de pick-up',
        desc: 'Aplicamos recubrimiento de alta resistencia para proteger la batea contra golpes, rayones y desgaste por carga pesada.',
        img: '/assets/workshop/tacoma-beige-antes-despues.jpg',
        alt: 'Tacoma beige — antes y después en el taller',
      },
      {
        title: 'Recubrimiento cerámico',
        desc: 'Sellamos la pintura con una capa protectora que realza el brillo y facilita la limpieza, ayudando a proteger el acabado del sol y la suciedad.',
        img: '/assets/workshop/pulido-hellcat.jpg',
        alt: 'Vehículo negro con brillo espejo en el taller',
      },
    ],
  },
];

export default function ServicesGrid({ lang }: ServicesGridProps) {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const es = lang === 'es';

  return (
    <section id="servicios" className="py-10 sm:py-12 glass-band border-b border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={headerRef}
          className={`max-w-3xl mb-8 transition-all duration-700 ease-out ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2f7bff]/10 border border-[#7fb3ff]/30 text-[#7fb3ff] text-xs font-semibold mb-3">
            <Wrench className="w-3.5 h-3.5" />
            <span>{es ? 'Nuestros Servicios' : 'Our Services'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight mb-2.5">
            Soluciones completas para que tu auto luzca y funcione como nuevo
          </h2>
          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
            Cada vehículo recibe un diagnóstico honesto, atención personalizada y trabajo
            garantizado en nuestro taller de Nogales.
          </p>
        </div>

        {CATEGORIES.map((cat) => (
          <div key={cat.title} className="mb-10 last:mb-6">
            <h3 className="text-lg sm:text-xl font-extrabold text-white mb-4 flex items-center gap-3">
              <span className="inline-block h-6 w-1 rounded bg-[#2f7bff]" />
              {cat.title}
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cat.services.map((srv) => (
                <article
                  key={srv.title}
                  className="overflow-hidden rounded-[22px] border border-[#7fb3ff]/25"
                  style={{
                    background:
                      'linear-gradient(165deg, rgba(38, 48, 63, 0.88), rgba(18, 23, 32, 0.82))',
                    boxShadow: '0 18px 40px rgba(0, 0, 0, 0.55)',
                  }}
                >
                  <img
                    src={srv.img}
                    alt={srv.alt}
                    loading="lazy"
                    className="h-44 w-full object-cover"
                  />
                  <div className="p-5">
                    <h4 className="text-base font-extrabold leading-snug text-white">
                      {srv.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#c3d2e6]">{srv.desc}</p>
                    <a
                      href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                        `Hola, me interesa información y presupuesto sobre el servicio de "${srv.title}".`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick('servicio')}
                      className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#7fb3ff]/45 bg-[#2f7bff]/15 px-4 py-2 text-[13px] font-bold text-[#a8c8ff] transition hover:bg-[#2f7bff]/30"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      {es ? 'Cotizar por WhatsApp' : 'Quote via WhatsApp'}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}

        <div
          className="rounded-[22px] border border-[#7fb3ff]/35 p-6 text-center"
          style={{
            background: 'linear-gradient(165deg, rgba(38, 48, 63, 0.92), rgba(18, 23, 32, 0.86))',
            boxShadow: '0 18px 44px rgba(0, 0, 0, 0.6)',
          }}
        >
          <p className="mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-neutral-200">
            ¿No estás seguro de qué servicio necesita tu vehículo? Envíanos fotos por WhatsApp
            para darte un estimado inicial o visítanos en Col. Los Encinos, Nogales, para una
            revisión presencial y un presupuesto exacto sin sorpresas.
          </p>
          <a
            href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
              'Hola, les envío fotos de mi vehículo para un estimado inicial.',
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('servicios_cta')}
            className="mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white shadow-[0_8px_24px_rgba(47,123,255,0.45)] transition hover:brightness-110"
            style={{ background: '#2f7bff', minHeight: 44 }}
          >
            <MessageCircle className="w-4 h-4" />
            {es ? 'Enviar fotos por WhatsApp' : 'Send photos via WhatsApp'}
          </a>
          <p className="mt-5 flex items-center justify-center gap-1.5 text-sm font-semibold text-emerald-400">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            {es ? 'Todo trabajo garantizado y de calidad' : 'All work guaranteed and quality'}
          </p>
        </div>
      </div>
    </section>
  );
}
