import React from 'react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-10 text-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted">© {year} Your Name. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="/resume.pdf" className="chip" target="_blank" rel="noopener noreferrer">Resume</a>
          <a href="https://github.com" className="chip" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com" className="chip" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
