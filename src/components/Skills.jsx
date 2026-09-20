import { useEffect, useMemo, useRef, useState } from 'react';
import SectionHeading from './SectionHeading.jsx';
import { SKILL_GROUPS } from '../data.js';

export default function Skills() {
  const gridRef = useRef(null);
  const [lit, setLit] = useState(false);

  // Number every skill so the dots can light up one after another.
  const groups = useMemo(() => {
    let n = 0;
    return SKILL_GROUPS.map((g) => ({ ...g, items: g.items.map((label) => ({ label, i: n++ })) }));
  }, []);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLit(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="block" id="skills">
      <div className="wrap">
        <SectionHeading>Skills</SectionHeading>
        <p className="sub">Filled dots are tools I use regularly. Hollow dots are ones I know at a working level.</p>
        <div className={`skills${lit ? ' lit' : ''}`} ref={gridRef}>
          {groups.map((g) => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <ul className={`pads${g.soft ? ' soft' : ''}`}>
                {g.items.map((item) => (
                  <li key={item.label} style={{ '--i': item.i }}>{item.label}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
