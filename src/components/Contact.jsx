import { useState } from 'react';
import SectionHeading from './SectionHeading.jsx';
import { EMAIL, GITHUB, LINKEDIN } from '../data.js';

export default function Contact() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = `Portfolio message from ${name.trim()}`;
    const body = `${message.trim()}\n\n${name.trim()}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="block" id="contact">
      <div className="wrap">
        <SectionHeading>Contact</SectionHeading>
        <p className="sub">
          I&apos;m looking for a software engineering role where I can solve technical problems and learn from a team.
        </p>
        <div className="contact-grid">
          <form className="term" onSubmit={onSubmit}>
            <label>
              Your name
              <input type="text" name="name" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label>
              Message
              <textarea name="message" required value={message} onChange={(e) => setMessage(e.target.value)} />
            </label>
            <button className="btn primary" type="submit">Write the email</button>
            <p className="hint">This opens your email app with the message filled in.</p>
          </form>
          <div className="links">
            <a href={`mailto:${EMAIL}`}><span>Email</span><span>{EMAIL}</span></a>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer"><span>GitHub</span><span>shivanand-2002</span></a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><span>shivanand-gourkar</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
