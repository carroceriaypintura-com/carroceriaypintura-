import { useEffect, useRef, useState } from 'react';
import { Facebook, Instagram, Play } from 'lucide-react';

interface Props {
  red: 'instagram' | 'facebook' | 'tiktok';
  url: string;
  src: string;
  titulo: string;
}

const portadas = new Map<string, string>(); // portadas de TikTok ya pedidas

// Cuadrito de una publicación. Nunca queda en blanco: si la red no entrega
// la foto, muestra un cuadro con su logo y el título.
export default function Miniatura({ red, url, src, titulo }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [imagen, setImagen] = useState(src || portadas.get(url) || '');
  const [fallo, setFallo] = useState(false);

  // TikTok entrega la portada de cada video en su servicio público oEmbed.
  // Se pide solo cuando el cuadro aparece en pantalla.
  useEffect(() => {
    if (red !== 'tiktok' || imagen || !ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      fetch(`https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (!data?.thumbnail_url) return;
          portadas.set(url, data.thumbnail_url);
          setImagen(data.thumbnail_url);
        })
        .catch(() => {});
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [red, url, imagen]);

  const fondo = red === 'instagram'
    ? 'from-[#f09433] via-[#dc2743] to-[#bc1888]'
    : red === 'facebook' ? 'from-[#1877F2] to-[#0b3d91]' : 'from-neutral-800 to-black';

  return (
    <span ref={ref} className="relative block w-full aspect-square overflow-hidden bg-neutral-900">
      {imagen && !fallo ? (
        <img src={imagen} alt={titulo} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFallo(true)} className="w-full h-full object-cover" />
      ) : (
        <span className={`w-full h-full flex flex-col items-center justify-center gap-1.5 p-2 bg-gradient-to-br ${fondo} text-white text-center`}>
          {red === 'instagram' ? <Instagram className="w-7 h-7" /> : red === 'facebook' ? <Facebook className="w-7 h-7" /> : <i className="fa-brands fa-tiktok text-2xl" aria-hidden="true"></i>}
          <span className="text-[10px] font-bold leading-tight line-clamp-2">{titulo}</span>
        </span>
      )}
      {red === 'tiktok' && imagen && !fallo && <Play className="absolute bottom-1.5 left-1.5 w-4 h-4 text-white drop-shadow" />}
    </span>
  );
}
