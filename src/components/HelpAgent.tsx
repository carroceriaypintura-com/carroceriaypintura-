import { useEffect, useRef, useState } from 'react';
import { Bot, MessageCircle, Send, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content';
import { trackWhatsAppClick } from '../lib/analytics';

// Agente de ayuda gratuito: respuestas preparadas en el propio sitio,
// sin servicios externos ni costo por mensaje.
type Msg = { from: 'bot' | 'user'; text: string };

const WA = `https://wa.me/${BUSINESS_INFO.whatsappNumber}`;

const ANSWERS: { keys: string[]; text: string }[] = [
  {
    keys: ['paquete', 'paquetes'],
    text: 'Paquetes:\n1. Interior completo — $1,500\n2. Pulido y faros — $1,800\n3. Lavado, pulida y cerámica — $2,500\n4. Corrección y detallado — $3,000\n5. Motor y chasis — $4,000\n6. Cerámico — $4,500\nTodos con garantía por escrito.',
  },
  {
    keys: ['precio', 'precios', 'cuesta', 'cuanto', 'cuánto', 'costo'],
    text: 'Precios de servicios:\n• Faros — $500\n• Pulido — $1,700 a $2,500\n• Cerámico — $800 a $1,500\n• Detallado interior — $1,500 a $2,000\n• Limpieza de motor — $800\n• Texturizado de caja de pickup — $3,500\nPintura, carrocería y enderezado se cotizan en el taller según el daño.',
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
    text: 'Para golpe o pintura el precio depende del daño. Mándanos por WhatsApp fotos del carro, marca, modelo y año, y te confirmamos. También puedes usar el cotizador del sitio. La cotización por escrito para choque o comprobante cuesta $500 y se descuenta si la reparación se hace en el taller.',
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
    text: 'La restauración de faros cuesta $500. El Paquete 2, pulido y faros, cuesta $1,800.',
  },
  {
    keys: ['pulido', 'pulida', 'brillo'],
    text: 'El pulido va de $1,700 a $2,500 según el tamaño. Es pulido, no pintura: revive el brillo de tu pintura actual.',
  },
  {
    keys: ['ceramico', 'cerámico', 'ceramica', 'cerámica'],
    text: 'El recubrimiento cerámico va de $800 a $1,500. El Paquete 6, cerámico completo con corrección y detallado, cuesta $4,500.',
  },
  {
    keys: ['interior', 'asientos', 'alfombra'],
    text: 'El detallado interior va de $1,500 a $2,000. El Paquete 1, interior completo, cuesta $1,500.',
  },
  {
    keys: ['telefono', 'teléfono', 'whatsapp', 'llamar', 'numero', 'número'],
    text: 'WhatsApp y llamadas: (631) 132-2616. Toca el botón verde de abajo y te atendemos directo.',
  },
];

const FALLBACK =
  'Eso te lo confirmamos directo por WhatsApp al (631) 132-2616. Si es cotización, manda fotos del carro con marca, modelo y año.';

const QUICK = ['Paquetes', 'Precios', 'Horario', 'Ubicación', 'Cotizar un golpe'];

function answerFor(raw: string): string {
  const q = raw.toLowerCase();
  for (const a of ANSWERS) if (a.keys.some((k) => q.includes(k))) return a.text;
  return FALLBACK;
}

export default function HelpAgent() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      from: 'bot',
      text: 'Hola, soy el asistente del taller. Pregúntame por paquetes, precios, horario o ubicación, o toca una opción.',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, open]);

  const ask = (text: string) => {
    const t = text.trim();
    if (!t) return;
    setMsgs((m) => [...m, { from: 'user', text: t }, { from: 'bot', text: answerFor(t) }]);
    setInput('');
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Cerrar asistente de ayuda' : 'Abrir asistente de ayuda'}
        className="fixed bottom-20 left-3 sm:bottom-24 sm:left-6 z-40 flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0047d6] hover:bg-[#2f7bff] text-white font-bold text-xs sm:text-sm shadow-[0_0_20px_rgba(47,123,255,0.45)] transition-all hover:scale-105 cursor-pointer"
      >
        {open ? <X className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
        <span>Ayuda</span>
      </button>

      {open && (
        <section
          aria-label="Asistente de ayuda del taller"
          className="fixed bottom-32 left-3 right-3 sm:right-auto sm:left-6 sm:bottom-36 z-40 sm:w-[360px] max-h-[65vh] flex flex-col rounded-2xl border border-[#2f7bff]/50 bg-[#0a0f1a]/95 backdrop-blur shadow-[0_0_30px_rgba(47,123,255,0.35)] overflow-hidden"
        >
          <header className="flex items-center gap-2 px-4 py-3 bg-[#0047d6] text-white">
            <Bot className="w-5 h-5" />
            <div className="leading-tight">
              <p className="font-bold text-sm">Asistente del taller</p>
              <p className="text-[11px] opacity-90">Respuestas rápidas · Lun a Sáb 8:00–18:00</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Cerrar"
              className="ml-auto p-1 rounded-full hover:bg-white/20 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2 text-sm">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={
                  m.from === 'user'
                    ? 'ml-auto w-fit max-w-[85%] whitespace-pre-line rounded-2xl rounded-br-sm bg-[#2f7bff] text-white px-3 py-2'
                    : 'mr-auto w-fit max-w-[85%] whitespace-pre-line rounded-2xl rounded-bl-sm bg-white/10 text-neutral-100 px-3 py-2'
                }
              >
                {m.text}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="flex flex-wrap gap-1.5 px-3 pb-2">
            {QUICK.map((q) => (
              <button
                key={q}
                onClick={() => ask(q)}
                className="px-2.5 py-1 rounded-full border border-[#2f7bff]/60 text-[#7db4ff] text-[11px] font-semibold hover:bg-[#2f7bff]/20 cursor-pointer"
              >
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
              className="p-2.5 rounded-full bg-[#0047d6] hover:bg-[#2f7bff] text-white cursor-pointer"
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
        </section>
      )}
    </>
  );
}
