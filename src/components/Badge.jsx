import React from 'react';
import clsx from 'classnames';

export default function Badge({ children, color = 'neon', className }) {
  const styles = clsx(
    'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs border',
    color === 'neon' && 'bg-neon/10 text-neon border-neon/30',
    color === 'accent' && 'bg-accent/10 text-accent border-accent/30',
    color === 'muted' && 'bg-white/5 text-muted border-white/10',
    className
  );
  return <span className={styles}>{children}</span>;
}
