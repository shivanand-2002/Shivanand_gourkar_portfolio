import { useEffect } from 'react';

// Drives the scroll rail (--p on <html>) and the timeline trace (--tp and .on on its items).
export default function useScrollTrace() {
  useEffect(() => {
    const root = document.documentElement;
    let ticking = false;

    const update = () => {
      ticking = false;
      const docH = root.scrollHeight;
      const p = Math.min(1, Math.max(0, window.scrollY / Math.max(1, docH - window.innerHeight)));
      root.style.setProperty('--p', p.toFixed(4));

      const tl = document.getElementById('timeline');
      if (!tl) return;
      const r = tl.getBoundingClientRect();
      const tp = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - r.top) / r.height));
      tl.style.setProperty('--tp', tp.toFixed(4));
      Array.from(tl.children).forEach((li) => {
        li.classList.toggle('on', li.getBoundingClientRect().top < window.innerHeight * 0.65);
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
}
