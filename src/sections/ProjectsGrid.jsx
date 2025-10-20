import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard.jsx';

const ProjectModal = React.lazy(() => import('../components/ProjectModal.jsx'));

const TAGS = ['All', 'Frontend', 'Fullstack', 'Design'];

const gradientImg = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
  <svg xmlns='http://www.w3.org/2000/svg' width='1600' height='900'>
    <defs><linearGradient id='g' x1='0' x2='1' y1='0' y2='1'>
      <stop stop-color='#001122' offset='0%'/><stop stop-color='#071028' offset='40%'/><stop stop-color='#0b1a2b' offset='100%'/>
    </linearGradient></defs>
    <rect width='1600' height='900' fill='url(%23g)'/>
    <circle cx='400' cy='300' r='120' fill='rgba(0,245,255,0.08)' />
    <circle cx='1200' cy='600' r='160' fill='rgba(255,107,107,0.08)' />
  </svg>
`);

const PROJECTS = [
  {
    id: 'p1',
    title: 'Motion Portfolio',
    description: 'Framer Motion + GSAP driven portfolio with accessible UX.',
    long: 'A responsive portfolio exploring scroll-driven motion and immersive micro-interactions with performance at the forefront.',
    tags: ['Frontend', 'Design'],
    cover: { src: gradientImg, alt: 'Abstract gradient cover' },
    links: [{ label: 'Live', href: '#' }, { label: 'Code', href: '#' }],
  },
  {
    id: 'p2',
    title: 'Realtime Dashboard',
    description: 'Fullstack analytics dashboard with WebSocket updates.',
    tags: ['Fullstack'],
    cover: { src: gradientImg, alt: 'Abstract gradient cover' },
    links: [{ label: 'Live', href: '#' }],
  },
  {
    id: 'p3',
    title: 'Design System',
    description: 'Accessible component library and tokens.',
    tags: ['Design', 'Frontend'],
    cover: { src: gradientImg, alt: 'Abstract gradient cover' },
  },
  {
    id: 'p4',
    title: 'E-commerce UX',
    description: 'Conversion-focused storefront and checkout.',
    tags: ['Frontend'],
    cover: { src: gradientImg, alt: 'Abstract gradient cover' },
  },
];

export default function ProjectsGrid() {
  const [active, setActive] = useState('All');
  const [modalIdx, setModalIdx] = useState(-1);
  const filtered = useMemo(() => PROJECTS.filter(p => active === 'All' || p.tags.includes(active)), [active]);

  useEffect(() => {
    const main = document.querySelector('main');
    if (!main) return;
    if (modalIdx >= 0) main.setAttribute('aria-hidden', 'true');
    else main.removeAttribute('aria-hidden');
  }, [modalIdx]);

  const openProject = (project) => {
    const idx = PROJECTS.findIndex(p => p.id === project.id);
    setModalIdx(idx);
  };
  const close = () => setModalIdx(-1);
  const prev = () => setModalIdx(i => (i - 1 + PROJECTS.length) % PROJECTS.length);
  const next = () => setModalIdx(i => (i + 1) % PROJECTS.length);

  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 py-20">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-semibold text-white">Projects</h2>
      </div>
      <div role="tablist" aria-label="Project filters" className="flex flex-wrap gap-2 mb-8">
        {TAGS.map(t => (
          <button
            key={t}
            role="tab"
            aria-pressed={active === t}
            className={`chip ${active === t ? 'bg-neon/20 border-neon/40 text-white' : ''}`}
            onClick={() => setActive(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filtered.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.35 }}
            >
              <ProjectCard project={p} onOpen={openProject} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Suspense fallback={null}>
        <ProjectModal
          isOpen={modalIdx >= 0}
          project={PROJECTS[modalIdx]}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      </Suspense>
    </section>
  );
}
