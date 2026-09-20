import { useLayoutEffect, useState } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import SectionHeading from './components/SectionHeading.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Journey from './components/Journey.jsx';
import Contact from './components/Contact.jsx';
import Probe from './components/Probe.jsx';
import useScrollTrace from './hooks/useScrollTrace.js';

function initialTheme() {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'dark' || attr === 'light') return attr;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme);

  // Layout effect so children see the new theme variables before their own effects run.
  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useScrollTrace();

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('sg-theme', next);
    } catch {
      /* storage unavailable, ignore */
    }
  };

  return (
    <>
      <div className="rail" aria-hidden="true">
        <div className="rail-fill" />
      </div>
      <Probe />
      <Nav theme={theme} onToggleTheme={toggleTheme} />

      <main id="top">
        <Hero theme={theme} />

        <section className="block" id="about">
          <div className="wrap">
            <SectionHeading>About</SectionHeading>
            <p className="about">
              I build full-stack apps with secure authentication, REST APIs and database integration, mostly on the
              MERN stack and in Java. My electronics degree shows up in embedded work like the ESP32 project below.
              At Innodata I evaluated LLM outputs, so I&apos;m used to hunting edge cases, writing clear bug reports and
              tracing failures back to a pattern.
            </p>
          </div>
        </section>

        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>

      <footer>
        <div className="wrap">
          <span>Shivanand Gourkar, Pune, India</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}
