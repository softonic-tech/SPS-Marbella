'use client';

import Image, { type ImageProps } from 'next/image';
import { useCallback, useState } from 'react';

/**
 * next/image with a soft fade-in once the file has painted.
 * Handles cache hits via the ref (complete before React hydrates).
 */
export default function SoftImage({ className, onLoad, ...rest }: ImageProps) {
  const [loaded, setLoaded] = useState(false);

  const attach = useCallback((node: HTMLImageElement | null) => {
    if (node?.complete && node.naturalWidth > 0) setLoaded(true);
  }, []);

  const classes = ['soft-img', loaded ? 'is-loaded' : null, className].filter(Boolean).join(' ');

  return (
    <Image
      {...rest}
      className={classes}
      ref={attach}
      onLoad={(event) => {
        setLoaded(true);
        onLoad?.(event);
      }}
    />
  );
}
