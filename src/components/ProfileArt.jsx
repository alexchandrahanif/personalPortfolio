import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function ProfileArt() {
  const canvas = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = canvas.current;
    if (reduced || !window.WebGL2RenderingContext) return;

    let cancelled = false;
    let dispose;
    import('./profileScene').then(({ mountScene }) => {
      if (!cancelled) dispose = mountScene(element);
    }).catch(error => console.warn('3D profile unavailable', error));

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [reduced]);

  return <canvas ref={canvas} aria-hidden="true"
    className="pointer-events-none absolute -left-[15%] top-1/2 aspect-square max-w-none w-[130%] -translate-y-1/2" />;
}
