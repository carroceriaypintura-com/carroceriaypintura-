import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Pause, Play, RotateCcw, RotateCw } from 'lucide-react';

const SPEED = 45; // grados por segundo del giro automático

// Tarjeta del taller en 3D: gira sola y la gente la puede arrastrar,
// voltear hacia cualquier lado o pausar.
export default function TarjetaGiratoria() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const playingRef = useRef(playing);
  playingRef.current = playing;

  const motion = useRef({
    angle: 0,
    tilt: 0,
    velocity: 0, // impulso al soltar, grados por segundo
    direction: 1,
    target: null as number | null, // cara a la que va con los botones
    dragging: false,
    moved: false,
    x: 0,
    y: 0,
    time: 0,
  });

  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const m = motion.current;
      if (!m.dragging) {
        if (m.target !== null) {
          m.angle += (m.target - m.angle) * Math.min(1, dt * 8);
          if (Math.abs(m.target - m.angle) < 0.3) {
            m.angle = m.target;
            m.target = null;
          }
        } else {
          m.angle += (m.velocity + (playingRef.current ? SPEED * m.direction : 0)) * dt;
          m.velocity *= Math.exp(-3 * dt);
        }
        m.tilt *= Math.exp(-4 * dt);
      }
      if (cardRef.current) cardRef.current.style.transform = `rotateX(${m.tilt}deg) rotateY(${m.angle}deg)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const flip = (direction: 1 | -1) => {
    const m = motion.current;
    const from = m.target ?? m.angle;
    m.target = (Math.round(from / 180) + direction) * 180;
    m.velocity = 0;
    m.direction = direction;
    setPlaying(false);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    Object.assign(motion.current, { dragging: true, moved: false, target: null, velocity: 0, x: e.clientX, y: e.clientY, time: e.timeStamp });
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const m = motion.current;
    if (!m.dragging || !e.isPrimary) return;
    const dx = e.clientX - m.x;
    const dy = e.clientY - m.y;
    if (!m.moved && Math.hypot(dx, dy) < 6) return;
    const dt = Math.max((e.timeStamp - m.time) / 1000, 0.008);
    m.moved = true;
    m.angle += dx * 0.5;
    m.tilt = Math.max(-25, Math.min(25, m.tilt - dy * 0.3));
    m.velocity = Math.max(-600, Math.min(600, (dx * 0.5) / dt));
    if (dx) m.direction = Math.sign(dx);
    Object.assign(m, { x: e.clientX, y: e.clientY, time: e.timeStamp });
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const m = motion.current;
    if (!m.dragging || !e.isPrimary) return;
    m.dragging = false;
    if (e.type === 'pointercancel' || e.timeStamp - m.time > 100) m.velocity = 0;
    // Un toque sin arrastrar pausa o continúa el giro.
    if (e.type === 'pointerup' && !m.moved) setPlaying((p) => !p);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') flip(-1);
    else if (e.key === 'ArrowRight') flip(1);
    else if (e.key === ' ' || e.key === 'Enter') setPlaying((p) => !p);
    else return;
    e.preventDefault();
  };

  return (
    <div className="tarjeta-bloque min-w-0">
      <div
        role="group"
        tabIndex={0}
        aria-label="Tarjeta del taller en 3D. Arrástrala para girarla, o usa las flechas y la barra espaciadora."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        className="tarjeta-escena"
      >
        <div ref={cardRef} className="tarjeta-3d">
          <img src="/assets/tarjeta/frente.jpg" width={1320} height={752} draggable={false} fetchPriority="high"
            alt="Taller de Carrocería y Pintura. José Zazueta #16, Col. Los Encinos, Nogales. Lunes a sábado, 8 a 6. WhatsApp 631 132 2616." />
          <img src="/assets/tarjeta/reverso.jpg" width={1320} height={752} draggable={false} className="tarjeta-reverso"
            alt="Reverso de la tarjeta con código QR para escribir por WhatsApp." />
        </div>
      </div>
      <div className="tarjeta-controles flex flex-wrap items-center justify-center gap-2">
        <button type="button" onClick={() => flip(-1)} aria-label="Girar a la izquierda" className="action-pill svc-btn !px-4"><RotateCcw aria-hidden="true" /></button>
        <button type="button" onClick={() => { motion.current.target = null; setPlaying((p) => !p); }} className="action-pill svc-btn">
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          {playing ? 'Pausar' : 'Girar'}
        </button>
        <button type="button" onClick={() => flip(1)} aria-label="Girar a la derecha" className="action-pill svc-btn !px-4"><RotateCw aria-hidden="true" /></button>
        <p className="w-full text-center text-xs text-neutral-400">Arrastra la tarjeta para moverla</p>
      </div>
    </div>
  );
}
