import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlintButton from '../components/GlintButton.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef(null);
  const ringRef = useRef(null);
  const blobRef = useRef(null);
  const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const parallaxIntensity = Number(import.meta.env.VITE_PARALLAX_INTENSITY || 0.6);

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom+=300 top',
          scrub: parallaxIntensity,
        },
      });
      tl.to(ringRef.current, { y: -60, rotate: 10, ease: 'none' }, 0)
        .to(blobRef.current, { y: -120, x: 40, ease: 'none' }, 0)
        .to('.hero-gradient', { y: -80, ease: 'none' }, 0);
    }, containerRef);
    return () => ctx.revert();
  }, [parallaxIntensity, prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return;
    const mm = window.matchMedia('(min-width: 768px)');
    if (!mm.matches) return; // disable on small screens
    const move = (e) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      ringRef.current && (ringRef.current.style.transform = `translate3d(${-dx * 20}px, ${-dy * 20}px, 0)`);
      blobRef.current && (blobRef.current.style.transform = `translate3d(${dx * 30}px, ${dy * 30}px, 0)`);
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, [prefersReduced]);

  return (
    <section id="home" ref={containerRef} className="relative z-10 overflow-hidden">
      <div className="hero-gradient absolute inset-0 -z-10 pointer-events-none bg-hero will-change-transform"></div>
      {/* Decorative elements */}
      <svg ref={ringRef} className="absolute -right-24 top-10 w-[28rem] h-[28rem] opacity-40" viewBox="0 0 400 400" aria-hidden>
        <defs>
          <linearGradient id="ring" x1="0" x2="1"><stop offset="0%" stopColor="#00f5ff"/><stop offset="100%" stopColor="#a0f9ff"/></linearGradient>
        </defs>
        <motion.circle
          cx="200"
          cy="200"
          r="160"
          fill="none"
          stroke="url(#ring)"
          strokeWidth="2"
          strokeDasharray="1000"
          initial={{ strokeDashoffset: 1000, opacity: 0.6 }}
          whileInView={{ strokeDashoffset: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />
      </svg>
      <div ref={blobRef} className="absolute -left-20 bottom-[-6rem] w-[30rem] h-[30rem] rounded-[40%] bg-white/10 backdrop-blur-xl border border-white/10" aria-hidden></div>

      <div className="max-w-6xl mx-auto px-4 pt-28 pb-24 relative">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="text-sm text-neon mb-2"
        >
          Creating delightful, high-performance web experiences
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight"
        >
          Futuristic interfaces with a calm, accessible soul
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-4 max-w-2xl"
        >
          I design and build modern UIs with React, Framer Motion and GSAP. This portfolio showcases scroll-driven motion, glassmorphism, and accessible, recruiter-friendly UX.
        </motion.p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <GlintButton href="#projects">View Projects</GlintButton>
          <a href="#contact" className="chip">Contact</a>
        </div>
      </div>
    </section>
  );
}
