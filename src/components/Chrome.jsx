import { links } from '../data/profile.js';

export function Header({ home }) {
  const to = (id) => (home ? `#${id}` : `/#${id}`);
  return (
    <header className={home ? 'top top-home' : 'top'}>
      <div className="wrap">
        <a className="wordmark" href="/">Hamsathul Haris</a>
        <nav aria-label="Main">
          <a href={to('work')}>Work</a>
          <a href={to('services')}>Services</a>
          <a href={to('background')}>Background</a>
          <a className="nav-contact" href={to('contact')}>Contact</a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p>Hamsathul Haris, Abu Dhabi</p>
        <nav aria-label="Profiles">
          <a href={links.linkedin}>LinkedIn</a>
          <a href={links.github}>GitHub</a>
          <a href={links.instagram}>Instagram</a>
          <a href={links.facebook}>Facebook</a>
        </nav>
      </div>
    </footer>
  );
}
