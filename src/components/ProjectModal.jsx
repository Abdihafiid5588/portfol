import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Badge from './Badge.jsx';
import useLockBodyScroll from '../utils/useLockBodyScroll.js';

export default function ProjectModal({ isOpen, project, onClose, onPrev, onNext }) {
  useLockBodyScroll(isOpen);
  const dialogRef = useRef(null);
  const lastActive = useRef(null);

  useEffect(() => {
    if (isOpen) {
      lastActive.current = document.activeElement;
      setTimeout(() => dialogRef.current?.focus(), 0);
    } else if (lastActive.current) {
      lastActive.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev?.();
      if (e.key === 'ArrowRight') onNext?.();
      if (e.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll('a,button,input,textarea,select,[tabindex]:not([tabindex="-1"])');
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
        else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/60" onClick={onClose} />
          <motion.div
            layoutId={`cover-${project.id}`}
            className="relative glass rounded-xl max-w-3xl w-full overflow-hidden"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          >
            <div className="aspect-[16/9] bg-hero">
              <picture>
                <source srcSet={project.cover?.src || ''} type="image/avif" />
                <source srcSet={project.cover?.src || ''} type="image/webp" />
                <img src={project.cover?.src || ''} alt={project.cover?.alt || ''} className="w-full h-full object-cover" />
              </picture>
            </div>
            <div className="p-5">
              <h3 className="text-white text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-sm mb-4">{project.long || project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags?.map((t, i) => <Badge key={i} color={i % 2 ? 'muted' : 'neon'}>{t}</Badge>)}
              </div>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {project.links?.map((l, i) => (
                    <a key={i} href={l.href} target="_blank" rel="noopener noreferrer" className="chip">{l.label}</a>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button onClick={onPrev} className="chip" aria-label="Previous project">←</button>
                  <button onClick={onNext} className="chip" aria-label="Next project">→</button>
                  <button onClick={onClose} className="chip" aria-label="Close modal">Close</button>
                </div>
              </div>
            </div>
            <button ref={dialogRef} className="sr-only">focus-sentinel</button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
