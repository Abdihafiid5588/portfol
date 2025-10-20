import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import SkipLink from './components/SkipLink.jsx';
import Hero from './sections/Hero.jsx';
import Skills from './sections/Skills.jsx';
import ProjectsGrid from './sections/ProjectsGrid.jsx';
import About from './sections/About.jsx';
import Contact from './sections/Contact.jsx';

const ParticlesCanvas = React.lazy(() => import('./components/ParticlesCanvas.jsx'));

function usePrefersReducedMotion() {
  const envPref = (import.meta.env.VITE_PREFER_REDUCED_MOTION || '').toString() === 'true';
  const [pref, setPref] = useState(envPref);
  useEffect(() => {
    if (envPref) return; // debug override
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = () => setPref(mq.matches);
    handler();
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, [envPref]);
  return pref;
}

export default function App() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const enableParticles = (import.meta.env.VITE_ENABLE_PARTICLES || 'true') !== 'false';

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('data-theme', theme);
    html.setAttribute('data-rm', prefersReducedMotion ? 'true' : 'false');
    localStorage.setItem('theme', theme);
  }, [theme, prefersReducedMotion]);

  const motionConfig = useMemo(() => ({
    reducedMotion: prefersReducedMotion ? 'always' : 'never',
    transition: { type: 'spring', stiffness: 260, damping: 24 },
  }), [prefersReducedMotion]);

  return (
    <MotionConfig {...motionConfig}>
      <a className="noise-overlay" aria-hidden="true" tabIndex={-1}></a>
      <SkipLink href="#main" />
      <Header theme={theme} setTheme={setTheme} />
      <main id="main" aria-live="polite" className="relative">
        <Suspense fallback={null}>
          {enableParticles && !prefersReducedMotion ? <ParticlesCanvas /> : null}
        </Suspense>
        <Hero />
        <ProjectsGrid />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
