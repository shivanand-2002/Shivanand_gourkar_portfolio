import { useState } from 'react';
import SectionHeading from './SectionHeading.jsx';
import ProjectCard from './ProjectCard.jsx';
import { FILTERS, PROJECTS } from '../data.js';

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const matches = (p) => filter === 'all' || p.cats.includes(filter);
  const shown = PROJECTS.filter(matches).length;
  const label = FILTERS.find((f) => f.id === filter)?.label;

  return (
    <section className="block" id="projects">
      <div className="wrap">
        <SectionHeading>Projects</SectionHeading>
        <p className="sub">Three projects across web, Java and embedded work. Open a card to see what I built.</p>

        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              className="filter"
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="count" role="status" aria-live="polite">
          {filter === 'all'
            ? `Showing all ${shown} projects`
            : `Showing ${shown} ${label} project${shown === 1 ? '' : 's'}`}
        </p>

        <ul className="cards">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.id} project={p} hidden={!matches(p)} />
          ))}
        </ul>
      </div>
    </section>
  );
}
