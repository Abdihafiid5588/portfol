import React, { useEffect, useRef, useState } from 'react';

function isMobile() {
  return typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;
}

export default function ParticlesCanvas() {
  const canvasRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const prm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const allow = (import.meta.env.VITE_ENABLE_PARTICLES || 'true') !== 'false';
    if (!allow || prm || isMobile()) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let rafId; let width = 0; let height = 0;
    const DPR = Math.min(2, window.devicePixelRatio || 1);
    const count = Math.floor((window.innerWidth * window.innerHeight) / 24000);

    const pointer = { x: -9999, y: -9999 };
    const particles = Array.from({ length: count }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      r: 1.5 + Math.random() * 1.5,
    }));

    const resize = () => {
      width = canvas.width = Math.floor(window.innerWidth * DPR);
      height = canvas.height = Math.floor(window.innerHeight * DPR);
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.scale(DPR, DPR);
    };
    resize();

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left);
      pointer.y = (e.clientY - rect.top);
    };

    const onLeave = () => { pointer.x = -9999; pointer.y = -9999; };

    const step = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        // simple drift
        p.x += p.vx; p.y += p.vy;
        if (p.x < -20) p.x = window.innerWidth + 20;
        if (p.x > window.innerWidth + 20) p.x = -20;
        if (p.y < -20) p.y = window.innerHeight + 20;
        if (p.y > window.innerHeight + 20) p.y = -20;

        // repulse
        const dx = p.x - pointer.x; const dy = p.y - pointer.y; const d2 = dx*dx + dy*dy;
        if (d2 < 12000) { p.vx += dx * -0.00002; p.vy += dy * -0.00002; }
        p.vx *= 0.99; p.vy *= 0.99;

        // draw
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
        g.addColorStop(0, 'rgba(0,245,255,0.9)');
        g.addColorStop(1, 'rgba(0,245,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(step);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerleave', onLeave);
    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  );
}
