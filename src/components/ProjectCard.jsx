import React from 'react';
import { motion } from 'framer-motion';
import Badge from './Badge.jsx';
import { buildSrcSet } from '../utils/buildSrcSet.js';

export default function ProjectCard({ project, onOpen }) {
  const { id, title, description, tags = [], cover } = project;

  return (
    <motion.article
      layout
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      className="glass rounded-xl overflow-hidden focus-within:ring-2 ring-neon/60"
    >
      <button
        className="text-left w-full"
        onClick={() => onOpen(project)}
        onKeyDown={(e) => { if (e.key === 'Enter') onOpen(project); }}
        aria-label={`Open project ${title}`}
      >
        <motion.div layoutId={`cover-${id}`} className="aspect-[16/9] bg-hero">
          <img
            src={cover?.src || 'data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'1600\' height=\'900\'><defs><linearGradient id=\'g\' x1=\'0\' x2=\'1\' y1=\'0\' y2=\'1\'><stop stop-color=\'%23001122\' offset=\'0%\'/><stop stop-color=\'%23071028\' offset=\'40%\'/><stop stop-color=\'%230b1a2b\' offset=\'100%\'/></linearGradient></defs><rect width=\'1600\' height=\'900\' fill=\'url(%23g)\'/></svg>'}
            alt={cover?.alt || ''}
            loading="lazy"
            width="1600"
            height="900"
            className="w-full h-full object-cover"
            srcSet={buildSrcSet(cover?.src, [480, 768, 1024, 1600])}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </motion.div>
        <div className="p-4">
          <h3 className="text-white text-lg font-semibold mb-1">{title}</h3>
          <p className="text-sm mb-3">{description}</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((t, i) => <Badge key={i} color={i % 2 ? 'muted' : 'neon'}>{t}</Badge>)}
          </div>
        </div>
      </button>
    </motion.article>
  );
}
