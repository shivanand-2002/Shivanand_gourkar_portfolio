import SectionHeading from './SectionHeading.jsx';
import { JOURNEY } from '../data.js';

export default function Journey() {
  return (
    <section className="block" id="journey">
      <div className="wrap">
        <SectionHeading>Journey</SectionHeading>
        <p className="sub">Work, study and training, newest first.</p>
        <ol className="timeline" id="timeline">
          {JOURNEY.map((item) => (
            <li key={item.title}>
              <span className="when">{item.when}</span>
              <h3>{item.title}</h3>
              <span className="where">{item.where}</span>
              {item.details && (
                <ul className="detail">
                  {item.details.map((d) => <li key={d}>{d}</li>)}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
