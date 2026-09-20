import { useRef } from 'react';
import Scope from './Scope.jsx';
import { NAME } from '../data.js';

// The name is split into letters so each one can "power on" in sequence.
function Name({ text }) {
  let offset = 0;
  const words = text.split(' ').map((word) => {
    const start = offset;
    offset += word.length;
    return { word, start };
  });
  return (
    <h1 className="ignite" aria-label={text}>
      {words.map(({ word, start }) => (
        <span className="word" key={word} aria-hidden="true">
          {word.split('').map((ch, i) => (
            <span className="ch" key={start + i} style={{ '--i': start + i }}>
              {ch}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

export default function Hero({ theme }) {
  const heroRef = useRef(null);

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <div className="wrap">
        <p className="avail">
          Open to Software Engineer and Frontend Engineer roles in Pune, Mumbai and Hyderabad, onsite or remote.
        </p>
        <Name text={NAME} />
        <p className="lede">
          Full-stack developer with a B.E. in Electronics and Computer Engineering. I build MERN and Java applications
          with secure login, CRUD APIs and responsive dashboards.
        </p>
        <div className="cta">
          <a className="btn primary" href="#projects">See my projects</a>
          <a className="btn" href="#contact">Get in touch</a>
        </div>

        <Scope heroRef={heroRef} theme={theme} />
        <p className="scope-note">
          Move across this section to change the signal. Hover over the scope to place a measurement probe on the
          trace.
        </p>
      </div>
    </section>
  );
}
