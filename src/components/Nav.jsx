export default function Nav({ theme, onToggleTheme }) {
  return (
    <nav className="nav" aria-label="Main">
      <div className="wrap">
        <a className="mark" href="#top">Shivanand Gourkar</a>
        <ul>
          <li><a className="link" href="#projects">Projects</a></li>
          <li><a className="link" href="#skills">Skills</a></li>
          <li><a className="link" href="#journey">Journey</a></li>
          <li><a className="link" href="#contact">Contact</a></li>
          <li>
            <button className="theme" type="button" onClick={onToggleTheme}>
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
