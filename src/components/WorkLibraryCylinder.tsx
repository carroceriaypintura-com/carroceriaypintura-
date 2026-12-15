import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Images, X, ChevronLeft, ChevronRight, MessageCircle, Film, Library } from 'lucide-react';
import { Language } from '../types';
import { REAL_WORK_PHOTOS, WORKSHOP_VIDEOS, BUSINESS_INFO } from '../data/content';
import {
  subscribeToGalleryPhotos,
  subscribeToWorkshopVideos,
  StoredGalleryPhoto,
  StoredWorkshopVideo,
} from '../lib/siteContent';

// Cilindro 3D «Biblioteca de Trabajos»: reemplaza las secciones de álbum de
// fotos y de videos. Al tocarlo se abre la biblioteca completa con TODAS las
// fotos y TODOS los videos existentes (fijos + los guardados en Firestore).
export default function WorkLibraryCylinder({ lang }: { lang: Language }) {
  const es = lang === 'es';
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'fotos' | 'videos'>('fotos');
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [extraPhotos, setExtraPhotos] = useState<StoredGalleryPhoto[]>([]);
  const [extraVideos, setExtraVideos] = useState<StoredWorkshopVideo[]>([]);
  useEffect(() => subscribeToGalleryPhotos(setExtraPhotos), []);
  useEffect(() => subscribeToWorkshopVideos(setExtraVideos), []);

  const allPhotos = [
    ...extraPhotos.map((p) => ({
      id: `stored-${p.id}`,
      src: p.imageData,
      title: p.title || 'Foto del taller',
      titleEn: p.title || 'Workshop photo',
      desc: '',
      descEn: '',
      category: 'Taller',
    })),
    ...REAL_WORK_PHOTOS,
  ];
  const allVideos = [
    ...extraVideos.map((v) => ({
      id: `stored-${v.id}`,
      src: v.url,
      title: v.title || 'Video del taller',
      titleEn: v.title || 'Workshop video',
      desc: '',
      descEn: '',
    })),
    ...WORKSHOP_VIDEOS,
  ];
  const photo = active === null ? null : allPhotos[active];

  // Caras del cilindro: 8 fotos reales del taller.
  const faceIds = [
    'jeep-vino-frente',
    'camaro-gris-choque-reparado',
    'tacoma-beige-antes-despues',
    'bmw-x5-azul-antes-despues',
    'camaro-frente',
    'pulido-hellcat',
    'gmc-frente',
    'fachada',
  ];
  const faces = faceIds
    .map((id) => REAL_WORK_PHOTOS.find((p) => p.id === id))
    .filter((p): p is (typeof REAL_WORK_PHOTOS)[number] => Boolean(p));

  const close = () => {
    setOpen(false);
    setActive(null);
  };
  const openLibrary = (initialTab: 'fotos' | 'videos') => {
    setTab(initialTab);
    setActive(null);
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (tab === 'fotos' && active !== null) {
        if (event.key === 'ArrowRight') setActive((i) => (i === null ? null : (i + 1) % allPhotos.length));
        if (event.key === 'ArrowLeft') setActive((i) => (i === null ? null : (i - 1 + allPhotos.length) % allPhotos.length));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, tab, active, allPhotos.length]);

  return (
    <section id="biblioteca" className="py-10 sm:py-14 border-b border-white/10 glass-band overflow-hidden">
      <style>{`
        .work-cylinder-scene { perspective: 1100px; }
        .work-cylinder {
          transform-style: preserve-3d;
          animation: work-cylinder-spin 36s linear infinite;
        }
        .work-cylinder-scene:hover .work-cylinder,
        .work-cylinder-scene:focus-within .work-cylinder { animation-play-state: paused; }
        @keyframes work-cylinder-spin {
          from { transform: rotateX(-6deg) rotateY(0deg); }
          to { transform: rotateX(-6deg) rotateY(-360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .work-cylinder { animation: none; transform: rotateX(-6deg) rotateY(-18deg); }
        }
      `}</style>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold flex items-center justify-center gap-2">
          <Library className="text-purple-300" aria-hidden="true" />
          {es ? 'Biblioteca de Trabajos' : 'Work Library'}
        </h2>
        <p className="text-xs sm:text-sm text-neutral-300 mt-2">
          {es
            ? `Todas nuestras fotos y videos en un solo lugar: ${allPhotos.length} fotos y ${allVideos.length} videos. Toca el cilindro para abrirla.`
            : `All our photos and videos in one place: ${allPhotos.length} photos and ${allVideos.length} videos. Tap the cylinder to open it.`}
        </p>

        <button
          type="button"
          onClick={() => openLibrary('fotos')}
          aria-label={es ? 'Abrir la Biblioteca de Trabajos' : 'Open the Work Library'}
          className="work-cylinder-scene group relative mx-auto mt-8 block h-56 w-full max-w-md cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-purple-400 sm:h-64"
        >
          <span className="work-cylinder absolute left-1/2 top-1/2 -ml-16 -mt-24 block h-48 w-32 sm:-ml-[4.5rem] sm:w-36">
            {faces.map((item, index) => (
              <span
                key={item.id}
                className="absolute inset-0 overflow-hidden rounded-2xl border border-white/25 bg-black shadow-[0_18px_50px_rgba(0,0,0,0.55)]"
                style={{
                  transform: `rotateY(${(360 / faces.length) * index}deg) translateZ(160px)`,
                  backfaceVisibility: 'hidden',
                }}
              >
                <img src={item.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                <span className="absolute inset-x-0 bottom-0 bg-black/60 px-2 py-1 text-[10px] font-semibold text-neutral-100">
                  {es ? item.title : item.titleEn}
                </span>
              </span>
            ))}
          </span>
        </button>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={() => openLibrary('fotos')} className="action-pill svc-btn">
            <Images aria-hidden="true" />
            {es ? `Abrir biblioteca · ${allPhotos.length} fotos` : `Open library · ${allPhotos.length} photos`}
          </button>
          <button type="button" onClick={() => openLibrary('videos')} className="action-pill svc-btn">
            <Film aria-hidden="true" />
            {es ? `${allVideos.length} videos` : `${allVideos.length} videos`}
          </button>
        </div>
      </div>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-[70] bg-black/90 p-2 sm:p-6 flex items-center justify-center" onClick={close}>
            <div
              id="work-library"
              role="dialog"
              aria-modal="true"
              aria-labelledby="work-library-title"
              className="w-full max-w-5xl max-h-[94dvh] overflow-y-auto rounded-2xl border border-white/15 bg-[#131823]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="sticky top-0 z-10 bg-[#131823] border-b border-white/10 p-3 sm:p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 id="work-library-title" className="font-bold text-sm sm:text-lg">
                    {tab === 'fotos' && photo
                      ? es
                        ? photo.title
                        : photo.titleEn
                      : `${es ? 'Biblioteca de Trabajos' : 'Work Library'} · ${allPhotos.length} ${es ? 'fotos' : 'photos'} · ${allVideos.length} videos`}
                  </h3>
                  <button ref={closeRef} type="button" onClick={close} aria-label="Cerrar biblioteca" className="action-pill action-rose !px-3">
                    <X aria-hidden="true" />
                    <span className="hidden sm:inline">Cerrar</span>
                  </button>
                </div>
                <div className="flex gap-2" role="tablist" aria-label={es ? 'Tipo de contenido' : 'Content type'}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === 'fotos'}
                    onClick={() => {
                      setTab('fotos');
                      setActive(null);
                    }}
                    className={`action-pill ${tab === 'fotos' ? 'action-purple' : 'svc-btn'}`}
                  >
                    <Images aria-hidden="true" />
                    {es ? `Fotos (${allPhotos.length})` : `Photos (${allPhotos.length})`}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === 'videos'}
                    onClick={() => {
                      setTab('videos');
                      setActive(null);
                    }}
                    className={`action-pill ${tab === 'videos' ? 'action-purple' : 'svc-btn'}`}
                  >
                    <Film aria-hidden="true" />
                    {`Videos (${allVideos.length})`}
                  </button>
                </div>
              </div>

              {tab === 'fotos' ? (
                photo ? (
                  <div className="p-3 sm:p-4 space-y-3">
                    <img src={photo.src} alt={photo.title} className="w-full h-[48dvh] sm:h-[58dvh] object-contain bg-black rounded-xl" />
                    <div className="flex items-center justify-between gap-2">
                      <button type="button" aria-label="Foto anterior" onClick={() => setActive((active! - 1 + allPhotos.length) % allPhotos.length)} className="action-pill action-purple !px-3">
                        <ChevronLeft aria-hidden="true" />
                      </button>
                      <button type="button" onClick={() => setActive(null)} className="action-pill action-purple">
                        <Images aria-hidden="true" />
                        {es ? 'Ver todas' : 'See all'}
                      </button>
                      <button type="button" aria-label="Foto siguiente" onClick={() => setActive((active! + 1) % allPhotos.length)} className="action-pill action-purple !px-3">
                        <ChevronRight aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-xs text-neutral-300">
                      {active! + 1} / {allPhotos.length} · {es ? photo.desc : photo.descEn}
                    </p>
                    <a
                      href={`${BUSINESS_INFO.social.whatsapp}?text=${encodeURIComponent(`Hola, me interesa cotizar un trabajo similar a la foto ${photo.title}.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-pill action-green"
                    >
                      <MessageCircle aria-hidden="true" />
                      Cotizar por WhatsApp
                    </a>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3 sm:p-4">
                    {allPhotos.map((item, index) => (
                      <button key={item.id} type="button" onClick={() => setActive(index)} className="rounded-xl overflow-hidden border border-white/10 bg-black text-left">
                        <img src={item.src} alt={item.title} loading="lazy" className="aspect-[4/3] w-full object-contain" />
                        <span className="block p-2 text-xs text-neutral-200">{es ? item.title : item.titleEn}</span>
                      </button>
                    ))}
                  </div>
                )
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3 sm:p-4">
                  {allVideos.map((item) => (
                    <figure key={item.id} className="overflow-hidden rounded-xl border border-white/15 bg-black text-left">
                      <video src={item.src} muted loop playsInline controls preload="metadata" className="aspect-[9/16] w-full object-cover" />
                      <figcaption className="px-2 sm:px-3 py-2 text-[10px] sm:text-sm text-neutral-200">
                        {es ? item.title : item.titleEn}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
