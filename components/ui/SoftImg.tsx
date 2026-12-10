'use client';

import { useCallback, useState, type ImgHTMLAttributes } from 'react';

/**
 * Native <img> with a soft fade-in once loaded (including cached images).
 */
export default function SoftImg({
  className,
  onLoad,
  ...rest
}: ImgHTMLAttributes<HTMLImageElement>) {
  const [loaded, setLoaded] = useState(false);

  const attach = useCallback((node: HTMLImageElement | null) => {
    if (node?.complete && node.naturalWidth > 0) setLoaded(true);
  }, []);

  const classes = ['soft-img', loaded ? 'is-loaded' : null, className].filter(Boolean).join(' ');

  return (
    // eslint-disable-next-line @next/next/no-img-element -- intentional for local Reference/gallery assets
    <img
      {...rest}
      ref={attach}
      className={classes}
      onLoad={(event) => {
        setLoaded(true);
        onLoad?.(event);
      }}
    />
  );
}
