import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { rjs, nodejs, typescript, postgresql, figma, git } from '../assets';
import { useLanguage } from '../context/LanguageContext';
import './journey.css';

const tools = [rjs, nodejs, typescript, postgresql, figma, git];

export default function Journey() {
  const { isEnglish } = useLanguage();
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const canvas = ref.current;
    let cancelled = false;
    let dispose;
    import('./profileScene').then(({ mountScene }) => {
      if (!cancelled) dispose = mountScene(canvas);
    }).catch(error => console.warn('3D unavailable', error));
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [reduced]);

  return <>
    <canvas ref={ref} aria-hidden="true" className="journey-canvas" />
    <section className="journey">
      <div className="journey-stage">
        <div className="journey-copy">
          <p className="text-xs uppercase font-bold tracking-[.24em] text-amber-400">
            {isEnglish ? 'About me' : 'Tentang saya'}
          </p>
          <h2 className="mt-5 text-4xl md:text-6xl font-bold">
            {isEnglish ? 'From interface to infrastructure.' : 'Dari antarmuka hingga infrastruktur.'}
          </h2>
          <p className="mt-6 text-slate-300 leading-7 max-w-md">
            {isEnglish
              ? 'I build the screens people use and the systems behind them, from hospital workflows to logistics and finance.'
              : 'Saya membangun antarmuka dan sistem di baliknya, mulai dari alur kerja rumah sakit hingga logistik dan keuangan.'}
          </p>
        </div>
        <div className="orbit" aria-hidden="true">
          {tools.map((src, i) => <img key={src} alt="" src={src} style={{ '--angle': i * 60 + 'deg' }} />)}
        </div>
      </div>
    </section>
  </>;
}
