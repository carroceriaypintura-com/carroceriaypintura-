import { Check, MessageCircle, Tag } from 'lucide-react';
import { Language } from '../types';
import { BUSINESS_INFO } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { trackWhatsAppClick } from '../lib/analytics';

interface PricePackagesProps {
  lang: Language;
}

// Paquetes y precios aprobados por Diego (2026-12-13). Vista previa:
// no publicar sin su aprobación viendo esta sección.
const PACKAGES = [
  {
    name: 'Paquete 1',
    nameEn: 'Package 1',
    price: 3000,
    items: [
      'Corrección de pintura',
      'Cerámica',
      'Detallado interior completo',
      'Pulida de faros',
    ],
    itemsEn: ['Paint correction', 'Ceramic', 'Full interior detailing', 'Headlight polish'],
  },
  {
    name: 'Paquete 2',
    nameEn: 'Package 2',
    price: 2500,
    items: [
      'Lavado de alfombra y asientos',
      'Pulida',
      'Cerámica',
      'Brillo en llantas y plásticos',
    ],
    itemsEn: ['Carpet and seat wash', 'Polish', 'Ceramic', 'Tire and plastic shine'],
  },
  {
    name: 'Interior completo',
    nameEn: 'Full interior',
    price: 1500,
    items: [
      'Lavado de alfombra y asientos',
      'Detallado interior',
      'Limpieza de plásticos y vidrios',
    ],
    itemsEn: ['Carpet and seat wash', 'Interior detailing', 'Plastic and glass cleaning'],
  },
  {
    name: 'Pulido y faros',
    nameEn: 'Polish and headlights',
    price: 1800,
    items: ['Pulido espejo', 'Restauración de faros', 'Brillo en llantas y plásticos'],
    itemsEn: ['Mirror polish', 'Headlight restoration', 'Tire and plastic shine'],
  },
  {
    name: 'Motor y chasis',
    nameEn: 'Engine and chassis',
    price: 4000,
    items: ['Lavado de motor', 'Lavado de chasis', 'Brillo en plásticos del motor'],
    itemsEn: ['Engine wash', 'Chassis wash', 'Engine plastic shine'],
  },
  {
    name: 'Cerámico',
    nameEn: 'Ceramic',
    price: 4500,
    items: [
      'Corrección de pintura',
      'Recubrimiento cerámico',
      'Detallado interior',
      'Pulida de faros',
    ],
    itemsEn: ['Paint correction', 'Ceramic coating', 'Interior detailing', 'Headlight polish'],
  },
];

// Precios de servicios dictados por Diego (2026-12-13).
const SERVICE_PRICES: {
  name: string;
  nameEn: string;
  price?: number;
  note?: string;
  noteEn?: string;
  sizes?: { label: string; labelEn: string; price: number }[];
}[] = [
  { name: 'Restauración de faros', nameEn: 'Headlight restoration', price: 500 },
  {
    name: 'Pulido profesional',
    nameEn: 'Professional polish',
    note: 'Incluye eliminación de rayones con la pulida.',
    noteEn: 'Scratch removal included with the polish.',
    sizes: [
      { label: 'Chico', labelEn: 'Small', price: 1700 },
      { label: 'Mediano', labelEn: 'Medium', price: 2000 },
      { label: 'Grande', labelEn: 'Large', price: 2500 },
    ],
  },
  {
    name: 'Recubrimiento cerámico',
    nameEn: 'Ceramic coating',
    sizes: [
      { label: 'Chico', labelEn: 'Small', price: 800 },
      { label: 'Mediano', labelEn: 'Medium', price: 1200 },
      { label: 'Grande', labelEn: 'Large', price: 1500 },
    ],
  },
  {
    name: 'Recubrimiento texturizado para caja de pickup',
    nameEn: 'Textured pickup bed coating',
    price: 3500,
  },
  {
    name: 'Detallado interior',
    nameEn: 'Interior detailing',
    sizes: [
      { label: 'Chico', labelEn: 'Small', price: 1500 },
      { label: 'Mediano', labelEn: 'Medium', price: 1800 },
      { label: 'Grande', labelEn: 'Large', price: 2000 },
    ],
  },
  { name: 'Limpieza de motor', nameEn: 'Engine cleaning', price: 800 },
];

export default function PricePackages({ lang }: PricePackagesProps) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.05 });
  const es = lang === 'es';

  const whatsappHref = (name: string, price: number) => {
    const text = es
      ? `Hola, me interesa el paquete ${name} de $${price.toLocaleString('es-MX')}. ¿Me confirmas cuándo lo puedo llevar?`
      : `Hi, I'm interested in the ${name} package for $${price.toLocaleString('en-US')} MXN. When can I bring my car in?`;
    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="paquetes" className="py-10 sm:py-12 glass-band border-b border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2f7bff]/10 border border-[#7fb3ff]/30 text-[#7fb3ff] text-xs font-semibold mb-3">
            <Tag className="w-3.5 h-3.5" />
            <span>{es ? 'Paquetes con precio' : 'Priced packages'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight mb-2.5">
            {es ? 'Paquetes de Detallado y Pulido' : 'Detailing and Polish Packages'}
          </h2>
          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
            {es
              ? 'Elige tu paquete y aparta tu lugar por WhatsApp.'
              : 'Pick your package and book your spot on WhatsApp.'}
          </p>
        </div>

        <div
          ref={ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {PACKAGES.map((pkg) => {
            const name = es ? pkg.name : pkg.nameEn;
            const items = es ? pkg.items : pkg.itemsEn;
            return (
              <article key={pkg.name} className="glass-panel rounded-2xl p-5 flex flex-col">
                <h3 className="text-lg font-bold text-white">{name}</h3>
                <p className="mt-1 text-4xl font-extrabold text-white tracking-tight">
                  ${pkg.price.toLocaleString(es ? 'es-MX' : 'en-US')}
                  <span className="ml-1 text-sm font-semibold text-neutral-300">MXN</span>
                </p>
                <ul className="mt-4 space-y-2 flex-1">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-neutral-200">
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#7fb3ff]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappHref(name, pkg.price)}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackWhatsAppClick('paquetes')}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#25d366] px-4 py-2.5 text-sm font-bold text-black transition hover:brightness-110"
                >
                  <MessageCircle className="w-4 h-4" />
                  {es ? 'Apartar por WhatsApp' : 'Book on WhatsApp'}
                </a>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-sm text-neutral-300 leading-relaxed">
          {es
            ? 'Golpes y reparación de hojalatería y pintura se cotizan en el taller según el daño, sin precio en esta lista. WhatsApp (631) 132-2616.'
            : 'Dents and body/paint repair are quoted at the shop based on the damage, with no price on this list. WhatsApp (631) 132-2616.'}
        </p>

        <h3 className="mt-10 text-xl sm:text-2xl font-bold text-white tracking-tight">
          {es ? 'Precios de servicios' : 'Service prices'}
        </h3>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SERVICE_PRICES.map((svc) => (
            <article key={svc.name} className="glass-panel rounded-2xl p-5">
              <h4 className="text-base font-bold text-white">{es ? svc.name : svc.nameEn}</h4>
              {svc.note && (
                <p className="mt-0.5 text-xs text-neutral-300">{es ? svc.note : svc.noteEn}</p>
              )}
              {svc.sizes ? (
                <ul className="mt-3 space-y-1.5">
                  {svc.sizes.map((s) => (
                    <li key={s.label} className="flex items-baseline justify-between text-sm">
                      <span className="text-neutral-300">{es ? s.label : s.labelEn}</span>
                      <span className="text-lg font-extrabold text-white">
                        ${s.price.toLocaleString(es ? 'es-MX' : 'en-US')}
                        <span className="ml-1 text-xs font-semibold text-neutral-300">MXN</span>
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-3xl font-extrabold text-white tracking-tight">
                  ${svc.price?.toLocaleString(es ? 'es-MX' : 'en-US')}
                  <span className="ml-1 text-sm font-semibold text-neutral-300">MXN</span>
                </p>
              )}
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-neutral-300 leading-relaxed">
          {es
            ? 'Pintura automotriz, carrocería y pintura, y reparación y enderezado de hojalatería se cotizan en el taller según el daño, sin precio en el sitio.'
            : 'Automotive paint, body and paint, and dent repair and straightening are quoted at the shop based on the damage, with no price on the site.'}
        </p>
      </div>
    </section>
  );
}
