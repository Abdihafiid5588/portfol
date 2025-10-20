import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from './ThemeToggle.jsx';
import useLockBodyScroll from '../utils/useLockBodyScroll.js';

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Header({ theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useLockBodyScroll(open);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      setScrolled(y > 8);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all ${scrolled ? 'backdrop-blur-xl bg-white/6 border-b border-white/10' : ''}`}>
      <div className="max-w-6xl mx-auto px-4">
        <div className={`flex items-center justify-between transition-all ${scrolled ? 'h-14' : 'h-16'}`}>
          <a href="#home" className="flex items-center gap-2 text-white font-heading">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-neon shadow-neon"></span>
            <span>Developer</span>
          </a>
          <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
            {links.map(l => (
              <a key={l.href} href={l.href} className="text-sm hover:text-white focus-visible:text-white">{l.label}</a>
            ))}
            <ThemeToggle theme={theme} setTheme={setTheme} />
          </nav>
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle theme={theme} setTheme={setTheme} />
            <button aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(v => !v)} className="chip" aria-label="Open menu">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
            </button>
          </div>
        </div>
      </div>
      {/* Neon pulse border */}
      <motion.div
        aria-hidden="true"
        className="h-px w-full bg-[radial-gradient(closest-side,rgba(0,245,255,0.9),transparent)]"
        initial={{ opacity: 0.5 }}
        animate={{ opacity: [0.25, 0.8, 0.25] }}
        transition={{ repeat: Infinity, duration: 4 }}
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/40"
            onClick={() => setOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="absolute right-0 top-0 h-full w-80 glass p-6 flex flex-col gap-4"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <span className="text-white font-heading">Menu</span>
                <button className="chip" onClick={() => setOpen(false)} aria-label="Close menu">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M6 6l12 12M18 6l-12 12"/></svg>
                </button>
              </div>
              <nav className="flex flex-col gap-3 mt-2" aria-label="Mobile">
                {links.map(l => (
                  <a key={l.href} className="text-base text-muted hover:text-white" href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
                ))}
              </nav>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
