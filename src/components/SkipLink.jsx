import React from 'react';

export default function SkipLink({ href = '#main' }) {
  return (
    <a
      href={href}
      className="sr-only focus:not-sr-only fixed top-3 left-3 z-[100] bg-surfaceDeep text-white px-4 py-2 rounded-md border border-white/10 shadow"
    >
      Skip to content
    </a>
  );
}
