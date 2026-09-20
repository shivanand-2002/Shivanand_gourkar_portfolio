import { useEffect, useRef, useState } from 'react';

export default function ProjectCard({ project, hidden }) {
  const [flipped, setFlipped] = useState(false);
  const frontRef = useRef(null);
  const backRef = useRef(null);
  const frontBtn = useRef(null);
  const backBtn = useRef(null);
  const focusNext = useRef(false);

  // Keep the hidden face out of the tab order and accessibility tree.
  useEffect(() => {
    frontRef.current.toggleAttribute('inert', flipped);
    backRef.current.toggleAttribute('inert', !flipped);
    if (focusNext.current) {
      focusNext.current = false;
      (flipped ? backBtn : frontBtn).current.focus({ preventScroll: true });
    }
  }, [flipped]);

  const toggle = () => {
    focusNext.current = true;
    setFlipped((f) => !f);
  };

  // Soft spotlight that follows the pointer across a face.
  const spot = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <li className={`card${flipped ? ' is-flipped' : ''}`} hidden={hidden}>
      <div className="card-inner">
        <div className="face front" ref={frontRef} onPointerMove={spot}>
          <span className="kind">{project.kind}</span>
          <h3>{project.title}</h3>
          <p>{project.blurb}</p>
          <ul className="chips">
            {project.chips.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <button className="flip" type="button" ref={frontBtn} onClick={toggle}>See details</button>
        </div>

        <div className="face back" ref={backRef} onPointerMove={spot}>
          <h3>{project.title}</h3>
          <ul className="pts">
            {project.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <div className="actions">
            {project.links.map((l) => (
              <a key={l.label} className="repo" href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
              </a>
            ))}
            <button className="flip" type="button" ref={backBtn} onClick={toggle}>Back</button>
          </div>
        </div>
      </div>
    </li>
  );
}
