import {
  Armchair,
  BadgeDollarSign,
  CarFront,
  Cog,
  Lightbulb,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { Language } from '../types';
import { BUSINESS_INFO } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { trackWhatsAppClick } from '../lib/analytics';

interface PriceListProps {
  lang: Language;
}

// Solo servicios de detallado con precio o estimado fijo, en MXN.
// Los golpes y reparaciones de hojalatería y pintura NO llevan precio
// en la lista: se cotizan en el taller según el daño.
// range: null = precio todavía por confirmar con el dueño.
const PRICES: Array<{
  icon: typeof Sparkles;
  es: string;
  en: string;
  range: string | null;
}> = [
  { icon: Sparkles, es: 'Pulido espejo', en: 'Mirror polish', range: '$1,500 – $2,800' },
  { icon: ShieldCheck, es: 'Recubrimiento cerámico 9H', en: '9H ceramic coating', range: '$3,500 – $5,500' },
  { icon: Lightbulb, es: 'Restauración de faros', en: 'Headlight restoration', range: '$700 – $1,000' },
  { icon: Armchair, es: 'Lavado / detallado interior', en: 'Interior wash / detailing', range: null },
  { icon: Cog, es: 'Lavado de motor', en: 'Engine wash', range: null },
  { icon: CarFront, es: 'Lavado de chasis', en: 'Chassis wash', range: null },
];

export default function PriceList({ lang }: PriceListProps) {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.08 });

  return (
    <section id="precios" className="py-10 sm:py-12 glass-band border-b border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={headerRef}
          className={`max-w-3xl mb-6 transition-all duration-700 ease-out ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2f7bff]/10 border border-[#7fb3ff]/30 text-[#7fb3ff] text-xs font-semibold mb-3">
            <BadgeDollarSign className="w-3.5 h-3.5" />
            <span>{lang === 'es' ? 'Precios de detallado' : 'Detailing prices'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight mb-2.5">
            {lang === 'es' ? 'Lista de precios' : 'Price list'}
          </h2>
          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
            {lang === 'es'
              ? 'Precios aproximados en pesos mexicanos (MXN) para servicios de detallado. El precio final se confirma según el tamaño y estado de tu carro, con fotos por WhatsApp o revisión en el taller. Garantía por escrito en cada trabajo.'
              : 'Approximate prices in Mexican pesos (MXN) for detailing services. The final price is confirmed based on your car size and condition, with photos on WhatsApp or an inspection at the shop. Written warranty on every job.'}
          </p>
        </div>

        <div
          ref={gridRef}
          className={`grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 transition-all duration-700 ease-out ${
            gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          {PRICES.map((item) => {
            const Icon = item.icon;
            const name = lang === 'es' ? item.es : item.en;
            const message =
              lang === 'es'
                ? item.range
                  ? `Hola Carrocería y Pintura Nogales, quiero cotizar: ${item.es} (vi el rango ${item.range} MXN en su sitio). ¿Me confirman el precio para mi carro?`
                  : `Hola Carrocería y Pintura Nogales, quiero cotizar: ${item.es}. ¿Me confirman el precio para mi carro?`
                : item.range
                  ? `Hello Carrocería y Pintura Nogales, I would like a quote for: ${item.en} (I saw the ${item.range} MXN range on your site). Can you confirm the price for my car?`
                  : `Hello Carrocería y Pintura Nogales, I would like a quote for: ${item.en}. Can you confirm the price for my car?`;
            return (
              <article
                key={item.es}
                className="rounded-[22px] glass-panel border border-white/10 p-5 flex flex-col"
              >
                <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#2f7bff]/15 border border-[#7fb3ff]/40 text-[#a8c8ff]">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </span>
                <h3 className="text-[15px] sm:text-base font-extrabold leading-snug text-white min-h-[42px]">
                  {name}
                </h3>
                {item.range ? (
                  <>
                    <p className="mt-1 text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                      {item.range}
                    </p>
                    <p className="text-xs font-semibold text-[#9fb4d0]">
                      {lang === 'es' ? 'MXN aprox.' : 'MXN approx.'}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="mt-1 text-xl sm:text-2xl font-extrabold tracking-tight text-[#a8c8ff]">
                      {lang === 'es' ? 'Precio por confirmar' : 'Price to confirm'}
                    </p>
                    <p className="text-xs font-semibold text-[#9fb4d0]">
                      {lang === 'es' ? 'Pregunta por WhatsApp' : 'Ask on WhatsApp'}
                    </p>
                  </>
                )}
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(`precios-${item.es}`)}
                  className="svc-btn mt-4 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-extrabold text-white transition"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  {lang === 'es' ? 'Cotizar por WhatsApp' : 'Quote on WhatsApp'}
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-5 rounded-[22px] glass-panel border border-white/10 p-5 flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#2f7bff]/15 border border-[#7fb3ff]/40 text-[#a8c8ff]">
            <Wrench className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-[15px] sm:text-base font-extrabold text-white">
              {lang === 'es'
                ? '¿Golpes o reparación de hojalatería y pintura?'
                : 'Dents or bodywork and paint repair?'}
            </h3>
            <p className="mt-1 text-sm text-neutral-300 leading-relaxed">
              {lang === 'es'
                ? 'Esos trabajos no tienen precio de lista: se cotizan llevándolo al taller, según el daño. Mándanos fotos por WhatsApp y te orientamos antes de venir.'
                : 'Those jobs have no list price: they are quoted at the shop, based on the damage. Send us photos on WhatsApp and we will guide you before you come in.'}
            </p>
          </div>
        </div>

        <p className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-emerald-400">
          <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          {lang === 'es'
            ? 'Sin sorpresas: el precio se confirma antes de empezar el trabajo.'
            : 'No surprises: the price is confirmed before work begins.'}
        </p>
      </div>
    </section>
  );
}
