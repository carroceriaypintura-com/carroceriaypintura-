import { useEffect, useState } from 'react';
import {
  Calculator,
  ChevronRight,
  Clock,
  Facebook,
  Home,
  Images,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Package,
  Phone,
  Star,
  Wrench,
  X,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/content';
import { trackWhatsAppClick } from '../lib/analytics';

const menuGroups = [
  {
    title: 'El taller',
    items: [
      { label: 'Inicio', detail: 'Portada del taller', href: '#inicio', Icon: Home },
      { label: 'Servicios', detail: 'Carrocería, pintura y detallado', href: '#servicios', Icon: Wrench },
      { label: 'Paquetes y precios', detail: 'Paquetes y precios de servicios', href: '#paquetes', Icon: Package },
    ],
  },
  {
    title: 'Trabajos y clientes',
    items: [
      { label: 'Videos y fotos de trabajos', detail: 'Galería de trabajos del taller', href: '#redes-sociales', Icon: Images },
      { label: 'Reseñas', detail: 'Opiniones de clientes', href: '#resenas', Icon: Star },
    ],
  },
  {
    title: 'Cotizar y visitar',
    items: [
      { label: 'Cotizador', detail: 'Pide tu estimado en línea', href: '#cotizador', Icon: Calculator },
      { label: 'Ubicación', detail: 'José Zazueta #16, Col. Los Encinos', href: '#ubicacion', Icon: MapPin },
      { label: 'Horario', detail: 'Lunes a sábado, 8:00 a. m. a 6:00 p. m.', href: '#ubicacion', Icon: Clock },
    ],
  },
];

const socialLinks = [
  { label: 'Facebook', detail: 'Taller de Carrocería y Pintura', href: BUSINESS_INFO.social.facebook, Icon: Facebook },
  { label: 'Instagram', detail: '@carroceriaypintura_', href: BUSINESS_INFO.social.instagram, Icon: Instagram },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-[#080a0e]/60 backdrop-blur-md border-b border-white/10 transition-all shadow-lg">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-4">
        <a href="#inicio" onClick={closeMenu} className="flex items-center gap-2.5 sm:gap-4 group min-w-0">
          <div className="relative w-9 h-11 sm:w-12 sm:h-14 shrink-0 transition-transform duration-300 group-hover:scale-105">
            <img
              src="/assets/new_design/shield_badge.png"
              alt="Carrocería y Pintura Nogales"
              className="w-full h-full object-contain filter drop-shadow-[0_4px_12px_rgba(255,255,255,0.12)]"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <div className="font-serif-luxury text-[17px] min-[400px]:text-lg sm:text-2xl font-bold text-white tracking-wide leading-tight whitespace-nowrap group-hover:text-amber-300 transition-colors">
              Carrocería y Pintura
            </div>
            <div className="text-[10px] sm:text-xs font-semibold tracking-[0.35em] text-neutral-300 uppercase leading-snug">
              N O G A L E S
            </div>
            <div className="hidden sm:block text-[9px] tracking-[0.25em] text-neutral-400 font-medium uppercase mt-0.5">
              ESTÉTICA QUE VALORIZA TU CAMINO
            </div>
          </div>
        </a>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={BUSINESS_INFO.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar por WhatsApp"
            onClick={() => trackWhatsAppClick('encabezado')}
            className="inline-flex min-h-12 min-w-12 items-center justify-center gap-2 px-0 sm:px-4 rounded-full text-sm font-bold text-black bg-emerald-500 hover:bg-emerald-400 border border-emerald-300/30 transition-all shadow-md hover:scale-105"
          >
            <MessageCircle className="w-6 h-6" aria-hidden="true" />
            <span className="hidden md:inline">WhatsApp</span>
          </a>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="menu-principal"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuOpen((open) => !open)}
            className="svc-btn inline-flex min-h-12 items-center justify-center gap-2 px-3.5 sm:px-5 rounded-full text-sm font-bold text-white cursor-pointer"
          >
            {menuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            <span>Menú</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="menu-principal"
          aria-label="Menú principal del sitio"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-b border-white/15 bg-[#070a10]/92 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.6),0_0_32px_rgba(80,160,255,0.16)]"
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {menuGroups.map((group) => (
              <div key={group.title}>
                <h2 className="px-2 pb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-amber-300">{group.title}</h2>
                <ul className="grid gap-1.5">
                  {group.items.map(({ label, detail, href, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        onClick={closeMenu}
                        className="glass-panel flex min-h-14 items-center gap-3 rounded-2xl px-3.5 py-2.5 text-white transition hover:brightness-125"
                      >
                        <Icon className="w-5 h-5 shrink-0 text-sky-300" aria-hidden="true" />
                        <span className="min-w-0 flex-1">
                          <span className="block text-[15px] font-bold leading-snug">{label}</span>
                          <span className="block text-xs leading-snug text-neutral-300">{detail}</span>
                        </span>
                        <ChevronRight className="w-4 h-4 shrink-0 text-neutral-400" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h2 className="px-2 pb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-amber-300">Redes sociales</h2>
              <ul className="grid gap-1.5">
                {socialLinks.map(({ label, detail, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeMenu}
                      className="glass-panel flex min-h-14 items-center gap-3 rounded-2xl px-3.5 py-2.5 text-white transition hover:brightness-125"
                    >
                      <Icon className="w-5 h-5 shrink-0 text-sky-300" aria-hidden="true" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-bold leading-snug">{label}</span>
                        <span className="block truncate text-xs leading-snug text-neutral-300">{detail}</span>
                      </span>
                      <ChevronRight className="w-4 h-4 shrink-0 text-neutral-400" aria-hidden="true" />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={BUSINESS_INFO.social.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    className="glass-panel flex min-h-14 items-center gap-3 rounded-2xl px-3.5 py-2.5 text-white transition hover:brightness-125"
                  >
                    <i className="fa-brands fa-tiktok w-5 text-center text-lg text-sky-300" aria-hidden="true"></i>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-bold leading-snug">TikTok</span>
                      <span className="block truncate text-xs leading-snug text-neutral-300">@taller_decarroceria</span>
                    </span>
                    <ChevronRight className="w-4 h-4 shrink-0 text-neutral-400" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.social.threads}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    className="glass-panel flex min-h-14 items-center gap-3 rounded-2xl px-3.5 py-2.5 text-white transition hover:brightness-125"
                  >
                    <i className="fa-brands fa-threads w-5 text-center text-lg text-sky-300" aria-hidden="true"></i>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-bold leading-snug">Threads</span>
                      <span className="block truncate text-xs leading-snug text-neutral-300">@carroceria_pintura_genesis</span>
                    </span>
                    <ChevronRight className="w-4 h-4 shrink-0 text-neutral-400" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-5 grid grid-cols-2 gap-2 sm:flex sm:justify-end">
            <a
              href={`tel:${BUSINESS_INFO.phoneCall}`}
              onClick={closeMenu}
              className="action-pill svc-btn min-h-12"
            >
              <Phone aria-hidden="true" />Llamar
            </a>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="action-pill svc-btn min-h-12"
            >
              <Navigation aria-hidden="true" />Cómo llegar
            </a>
            <a
              href={`${BUSINESS_INFO.social.whatsapp}?text=${encodeURIComponent('Hola, me gustaría cotizar una reparación para mi auto.')}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackWhatsAppClick('menu');
                closeMenu();
              }}
              className="action-pill action-green min-h-12 col-span-2 sm:col-span-1"
            >
              <MessageCircle aria-hidden="true" />Cotiza por WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
