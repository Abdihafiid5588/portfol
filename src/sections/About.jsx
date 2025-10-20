import React from 'react';
import { motion } from 'framer-motion';

const TIMELINE = [
  { year: '2021–Present', title: 'Senior Frontend Engineer', company: 'Acme Corp', points: ['Led performance initiatives', 'Built motion design system'] },
  { year: '2019–2021', title: 'Frontend Engineer', company: 'Startup XYZ', points: ['Shipped design system', 'Drove A11y improvements'] },
];

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-4 py-20">
      <h2 className="text-3xl font-semibold text-white mb-8">About</h2>
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <p className="mb-4">I craft immersive, accessible interfaces with a focus on motion, performance, and calm, futuristic aesthetics.</p>
          <p className="mb-4">In my work, I combine Framer Motion, GSAP, and robust engineering practices to deliver experiences that feel alive without compromising accessibility or performance.</p>
        </div>
        <div className="relative">
          <div className="absolute left-3 top-0 bottom-0 w-px bg-white/10" aria-hidden></div>
          <ul className="space-y-8">
            {TIMELINE.map((item, idx) => (
              <li key={idx} className="pl-8 relative">
                <span className="absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full bg-neon shadow-neon" aria-hidden></span>
                <motion.h3 className="text-white font-medium" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                  {item.title} • <span className="text-muted">{item.company}</span>
                </motion.h3>
                <div className="text-xs mb-2 text-muted">{item.year}</div>
                <ul className="list-disc ml-5 space-y-1 text-sm">
                  {item.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
