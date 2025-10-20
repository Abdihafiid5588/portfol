import React from 'react';
import clsx from 'classnames';

export default function GlintButton({ as: As = 'a', children, className, ...rest }) {
  return (
    <As
      className={clsx('glint btn border-neon/40 text-white bg-neon/20 hover:bg-neon/30', className)}
      {...rest}
    >
      {children}
    </As>
  );
}
