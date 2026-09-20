import { useEffect, useRef } from 'react';

// Copper ring that trails the mouse. Only for fine pointers and no reduced-motion preference.
export default function Probe() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || reduce || !window.matchMedia('(pointer: fine)').matches) return undefined;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let moving = false;
    let raf = 0;

    const tick = () => {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      el.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
      if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2) {
        raf = requestAnimationFrame(tick);
      } else {
        moving = false;
      }
    };

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX;
      ty = e.clientY;
      if (!el.classList.contains('on')) {
        cx = tx;
        cy = ty;
        el.classList.add('on');
      }
      const hot = e.target instanceof Element && !!e.target.closest('a,button,input,textarea');
      el.classList.toggle('hot', hot);
      if (!moving) {
        moving = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const onLeave = () => el.classList.remove('on');

    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="probe" aria-hidden="true" />;
}
