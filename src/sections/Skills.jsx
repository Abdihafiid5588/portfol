import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const GROUPS = [
  {
    label: 'Frontend',
    items: [
      { name: 'React', value: 90 },
      { name: 'TypeScript', value: 85 },
      { name: 'Framer Motion', value: 90 },
      { name: 'GSAP', value: 80 },
    ],
  },
  {
    label: 'Backend',
    items: [
      { name: 'Node.js', value: 75 },
      { name: 'Express', value: 70 },
      { name: 'GraphQL', value: 65 },
    ],
  },
  {
    label: 'Tools',
    items: [
      { name: 'Vite', value: 90 },
      { name: 'Jest', value: 70 },
      { name: 'Figma', value: 85 },
    ],
  },
];

export default function Skills() {
  const rootRef = useRef(null);
  const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!rootRef.current) return;
    const ctx = gsap.context(() => {
      document.querySelectorAll('[data-progress]')?.forEach((el) => {
        const target = Number(el.getAttribute('data-progress')) || 0;
        const fill = el.querySelector('.fill');
        if (!fill) return;
        if (prefersReduced) {
          fill.style.width = target + '%';
          return;
        }
        gsap.set(fill, { width: 0 });
        gsap.to(fill, {
          width: target + '%',
          ease: 'power2.out',
          duration: 1.2,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section id="skills" ref={rootRef} className="max-w-6xl mx-auto px-4 py-20">
      <h2 className="text-3xl font-semibold text-white mb-8">Skills</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {GROUPS.map((g) => (
          <div key={g.label} className="space-y-4">
            <h3 className="text-white/90 font-medium mb-2">{g.label}</h3>
            {g.items.map((s) => (
              <div key={s.name}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm">{s.name}</span>
                  <span className="text-xs text-muted">{s.value}%</span>
                </div>
                <div
                  className="mt-1 h-2 rounded-full bg-white/5 border border-white/10 overflow-hidden"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={s.value}
                  aria-label={`${s.name} skill ${s.value}%`}
                  data-progress={s.value}
                >
                  <div className="fill h-full bg-neon relative">
                    <span className="absolute -top-5 right-0 text-[10px] text-neon">{s.value}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
