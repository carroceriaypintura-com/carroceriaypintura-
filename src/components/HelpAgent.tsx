import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, SprayCan, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content';
import { PACKAGES, SERVICE_PRICES, formatMXN, packagePrice, servicePrice } from '../data/pricing';
import { trackWhatsAppClick } from '../lib/analytics';

// Agente de ayuda gratuito: respuestas preparadas en el propio sitio,
// sin servicios externos ni costo por mensaje.
type Msg = { from: 'bot' | 'user'; text: string };

const WA = `https://wa.me/${BUSINESS_INFO.whatsappNumber}`;


const pkgText = PACKAGES.map((p, i) => `${i + 1}. ${p.name} — ${formatMXN(p.price)}`).join('\n');
const svc = (id: string) => SERVICE_PRICES.find((s) => s.id === id)!;
const rangeText = (id: string) => { const r = servicePrice(id); return r.max > r.min ? `${formatMXN(r.min)} a ${formatMXN(r.max)}` : formatMXN(r.min); };
const svcText = [
  `• Faros — ${rangeText('faros')}`,
  `• Pulido — ${rangeText('pulido')}`,
  `• Cerámico — ${rangeText('ceramico')}`,
  `• Detallado interior — ${rangeText('interior')}`,
  `• Limpieza de motor — ${rangeText('motor')}`,
  `• Texturizado de caja de pickup — ${rangeText('texturizado')}`,
].join('\n');

const ANSWERS: { keys: string[]; text: string }[] = [
  {
    keys: ['paquete', 'paquetes'],
    text: `Paquetes:\n${pkgText}\nTodos con garantía por escrito.`,
  },
  {
    keys: ['precio', 'precios', 'cuesta', 'cuanto', 'cuánto', 'costo'],
    text: `Precios de servicios:\n${svcText}\nPintura, carrocería y enderezado se cotizan en el taller según el daño.`,
  },
  {
    keys: ['horario', 'hora', 'abren', 'cierran', 'abierto'],
    text: 'Horario: lunes a sábado, 8:00 a 18:00.',
  },
  {
    keys: ['ubicacion', 'ubicación', 'direccion', 'dirección', 'donde', 'dónde', 'llegar'],
    text: 'Estamos en José Zazueta #16, Col. Los Encinos, C.P. 84064, Nogales. En la sección de ubicación del sitio está el mapa y el botón Cómo llegar.',
  },
  {
    keys: ['golpe', 'choque', 'pintura', 'pintar', 'defensa', 'fascia', 'rayon', 'rayón', 'cotiz'],
    text: `Para golpe o pintura el precio depende del daño. Mándanos por WhatsApp fotos del carro, marca, modelo y año, y te confirmamos. También puedes usar el cotizador del sitio. La cotización por escrito para choque o comprobante cuesta ${formatMXN(svc('cotizacion-escrito').price!)} y se descuenta si la reparación se hace en el taller.`,
  },
  {
    keys: ['garantia', 'garantía'],
    text: 'El trabajo lleva garantía por escrito.',
  },
  {
    keys: ['cita', 'agendar', 'reservar', 'reserva'],
    text: 'Puedes agendar con el botón Agendar Cita del sitio, o por WhatsApp al (631) 132-2616.',
  },
  {
    keys: ['faros', 'faro'],
    text: `La restauración de faros cuesta ${rangeText('faros')}. El Paquete 2, pulido y faros, cuesta ${formatMXN(packagePrice('Paquete 2'))}.`,
  },
  {
    keys: ['pulido', 'pulida', 'brillo'],
    text: `El pulido va de ${rangeText('pulido')} según el tamaño. Es pulido, no pintura: revive el brillo de tu pintura actual.`,
  },
  {
    keys: ['ceramico', 'cerámico', 'ceramica', 'cerámica'],
    text: `El recubrimiento cerámico va de ${rangeText('ceramico')}. El Paquete 6, cerámico completo con corrección y detallado, cuesta ${formatMXN(packagePrice('Paquete 6'))}.`,
  },
  {
    keys: ['interior', 'asientos', 'alfombra'],
    text: `El detallado interior va de ${rangeText('interior')}. El Paquete 1, interior completo, cuesta ${formatMXN(packagePrice('Paquete 1'))}.`,
  },
  {
    keys: ['telefono', 'teléfono', 'whatsapp', 'llamar', 'numero', 'número'],
    text: 'WhatsApp y llamadas: (631) 132-2616. Toca el botón verde de abajo y te atendemos directo.',
  },
];

const FALLBACK =
  'Eso te lo confirmamos directo por WhatsApp al (631) 132-2616. Si es cotización, manda fotos del carro con marca, modelo y año.';

// Respaldo cuando se acaba el cupo gratis diario: el visitante ve un aviso
// claro y el botón de WhatsApp, nunca un error técnico. En la vista previa
// se simula con ?cupo=agotado en la dirección.
const QUOTA_NOTICE =
  'Por hoy ya atendí todo lo que puedo por aquí. Escríbenos por WhatsApp al 631 132 2616 y te atendemos directo.';
const quotaSimulated = () =>
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).get('cupo') === 'agotado';

const QUICK = ['Paquetes', 'Precios', 'Horario', 'Ubicación', 'Cotizar un golpe'];
// Muestrario de pintura: cada opción rápida es una muestra de color.
const SWATCHES = ['#2f7bff', '#0047d6', '#00c2ff', '#d4af37', '#ff3b30'];
// Fibra de carbono del taller, sin archivos ni costo.
const CARBON = {
  backgroundColor: '#070b14',
  backgroundImage:
    'repeating-linear-gradient(45deg, rgba(255,255,255,0.045) 0 2px, transparent 2px 4px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.045) 0 2px, transparent 2px 4px)',
} as const;
// Esfera dorada del logo, recreada con luz y sombra.
const GOLD_SPHERE = {
  background:
    'radial-gradient(circle at 32% 28%, #fff3c4 0%, #f5d76e 28%, #d4af37 55%, #8a6414 82%, #5c430c 100%)',
  boxShadow: 'inset -3px -4px 8px rgba(0,0,0,0.45), 0 0 14px rgba(212,175,55,0.55)',
} as const;

function answerFor(raw: string): string {
  const q = raw.toLowerCase();
  for (const a of ANSWERS) if (a.keys.some((k) => q.includes(k))) return a.text;
  return FALLBACK;
}

export default function HelpAgent() {
  const [quotaExhausted, setQuotaExhausted] = useState(quotaSimulated);
  const [open, setOpen] = useState(quotaSimulated);
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      from: 'bot',
      text: 'Hola, soy el asistente de cabina del taller. Pregúntame por paquetes, precios, horario o ubicación, o toca una muestra de color.',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, open]);

  const ask = (text: string) => {
    const t = text.trim();
    if (!t || quotaExhausted) return;
    try {
      const reply = answerFor(t);
      setMsgs((m) => [...m, { from: 'user', text: t }, { from: 'bot', text: reply }]);
    } catch {
      // Sin cupo o sin respuesta: respaldo a WhatsApp, sin error técnico.
      setQuotaExhausted(true);
    }
    setInput('');
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Cerrar asistente de cabina' : 'Abrir asistente de cabina'}
        style={CARBON}
        className="fixed bottom-20 right-3 sm:bottom-24 sm:right-6 z-40 flex items-center gap-2 pl-1.5 pr-3.5 py-1.5 rounded-full border border-[#d4af37]/70 text-white font-bold text-xs sm:text-sm shadow-[0_0_22px_rgba(47,123,255,0.5)] transition-all hover:scale-105 cursor-pointer"
      >
        <span style={GOLD_SPHERE} className="grid place-items-center w-8 h-8 rounded-full shrink-0">
          {open ? <X className="w-4 h-4 text-[#231a05]" /> : <SprayCan className="w-4 h-4 text-[#231a05]" />}
        </span>
        <span>Ayuda</span>
        <span aria-hidden className="flex gap-0.5">
          <i className="w-1 h-1 rounded-full bg-[#00c2ff]" />
          <i className="w-1 h-1 rounded-full bg-[#2f7bff] mt-0.5" />
          <i className="w-1 h-1 rounded-full bg-[#d4af37]" />
        </span>
      </button>

      {open && (
        <section
          aria-label="Asistente de cabina del taller"
          style={CARBON}
          className="fixed bottom-32 left-3 right-3 sm:left-auto sm:right-6 sm:bottom-36 z-40 sm:w-[360px] max-h-[65vh] flex flex-col rounded-[1.4rem] border border-[#d4af37]/50 shadow-[0_0_34px_rgba(47,123,255,0.45)] overflow-hidden"
        >
          <header className="relative flex items-center gap-2.5 px-4 py-3 text-white overflow-hidden bg-gradient-to-r from-[#0047d6] via-[#0a1f4d] to-black">
            <span aria-hidden className="absolute -right-3 top-0 h-full w-24 -skew-x-[24deg] bg-gradient-to-r from-transparent via-[#2f7bff]/50 to-[#d4af37]/60" />
            <span style={GOLD_SPHERE} className="relative grid place-items-center w-10 h-10 rounded-full shrink-0">
              <SprayCan className="w-5 h-5 text-[#231a05]" />
            </span>
            <div className="relative leading-tight">
              <p className="font-black tracking-wide text-sm uppercase">Asistente de cabina</p>
              <p className="text-[11px] text-[#bcd6ff]">Carrocería y Pintura · Lun a Sáb 8:00–18:00</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Cerrar"
              className="relative ml-auto p-1 rounded-full hover:bg-white/20 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <span aria-hidden className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00c2ff] via-[#2f7bff] to-[#d4af37]" />
          </header>

          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2 text-sm">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={
                  m.from === 'user'
                    ? 'ml-auto w-fit max-w-[85%] whitespace-pre-line rounded-2xl rounded-br-sm bg-gradient-to-br from-[#2f7bff] to-[#0047d6] text-white px-3 py-2 shadow-[0_4px_14px_rgba(47,123,255,0.35)]'
                    : 'mr-auto w-fit max-w-[85%] whitespace-pre-line rounded-2xl rounded-bl-sm bg-[#101a2e]/95 border-l-2 border-[#d4af37] text-neutral-100 px-3 py-2'
                }
              >
                {m.text}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {quotaExhausted ? (
            <div className="px-3 pb-3">
              <div
                role="status"
                className="rounded-2xl rounded-bl-sm bg-[#101a2e]/95 border-l-2 border-[#d4af37] text-neutral-100 px-3 py-2.5 text-sm whitespace-pre-line"
              >
                {QUOTA_NOTICE}
              </div>
              <a
                href={`${WA}?text=${encodeURIComponent('Hola Carrocería y Pintura Nogales, vengo del asistente del sitio y quiero cotizar.')}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('asistente-cupo-agotado')}
                className="mt-2.5 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-sm"
              >
                <MessageCircle className="w-4 h-4 fill-black" />
                Seguir por WhatsApp 631 132 2616
              </a>
            </div>
          ) : (
            <>
          <div className="flex flex-wrap gap-1.5 px-3 pb-2">
            {QUICK.map((q, i) => (
              <button
                key={q}
                onClick={() => ask(q)}
                className="flex items-center gap-1.5 pl-1.5 pr-2.5 py-1 rounded-full bg-black/50 border border-white/20 text-[#cfe4ff] text-[11px] font-semibold hover:border-[#d4af37]/70 cursor-pointer"
              >
                <i aria-hidden className="w-3.5 h-3.5 rounded-full border border-white/40" style={{ background: `linear-gradient(135deg, ${SWATCHES[i]} 55%, #05070d 130%)` }} />
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="flex items-center gap-2 px-3 pb-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu pregunta…"
              aria-label="Escribe tu pregunta"
              className="flex-1 min-w-0 rounded-full bg-white/10 border border-white/15 px-3.5 py-2 text-sm text-white placeholder:text-neutral-400 outline-none focus:border-[#2f7bff]"
            />
            <button
              type="submit"
              aria-label="Enviar pregunta"
              className="p-2.5 rounded-full bg-gradient-to-br from-[#2f7bff] to-[#0047d6] border border-[#d4af37]/60 text-white shadow-[0_0_14px_rgba(47,123,255,0.45)] cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          <a
            href={`${WA}?text=${encodeURIComponent('Hola Carrocería y Pintura Nogales, vengo del asistente del sitio y quiero cotizar.')}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('asistente')}
            className="flex items-center justify-center gap-2 mx-3 mb-3 px-4 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-sm"
          >
            <MessageCircle className="w-4 h-4 fill-black" />
            Seguir por WhatsApp
          </a>
            </>
          )}
        </section>
      )}
    </>
  );
}
