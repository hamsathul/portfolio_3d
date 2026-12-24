import { projects } from '../routes.js';
import { Avatar } from './Avatar.jsx';
import { Shot } from './Shot.jsx';

function Figure({ shot, eager, sizes }) {
  return (
    <figure className={shot.h > shot.w ? 'tall' : undefined}>
      <a href={`/shots/${shot.src}.webp`} aria-label={`Open full image: ${shot.caption}`}>
        <Shot shot={shot} eager={eager} sizes={sizes} />
      </a>
      <figcaption>{shot.caption}</figcaption>
    </figure>
  );
}

export function Project({ project: p }) {
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const [first, ...rest] = p.shots;
  // A phone screenshot is too tall to lead the page, so those all go in the gallery.
  const lead = first && first.w > first.h ? first : null;
  const gallery = lead ? rest : p.shots;

  return (
    <article className="project">
      <header className="wrap project-head">
        <p><a href="/#work">All work</a></p>
        <h1>{p.name}</h1>
        <p className="lede">{p.line}</p>
        {(p.url || p.repo) && (
          <p className="actions">
            {p.url && <a className="button" href={p.url}>Visit {p.name}</a>}
            {p.repo && <a className="button quiet" href={p.repo}>View the code on GitHub</a>}
          </p>
        )}
      </header>

      {lead && <div className="wrap lead"><Figure shot={lead} eager sizes="(min-width: 1200px) 1140px, 100vw" /></div>}

      <div className="wrap project-body">
        <dl className="facts">
          <div><dt>Status</dt><dd><span className="status" data-status={p.status}>{p.status}</span></dd></div>
          <div><dt>Industry</dt><dd>{p.sector}</dd></div>
          <div><dt>Runs on</dt><dd>{p.platforms}</dd></div>
          <div><dt>Languages</dt><dd>{p.languages}</dd></div>
          <div><dt>Built with</dt><dd>{p.stack.join(', ')}</dd></div>
        </dl>
        <div className="prose">
          <h2>What it does</h2>
          <p>{p.about}</p>
          {p.ai.length > 0 && (
            <>
              <h2>Where AI is used</h2>
              {p.ai.map((a) => <div key={a.title}><h3>{a.title}</h3><p>{a.text}</p></div>)}
            </>
          )}
          <h2>Main features</h2>
          <ul className="features">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          {p.notes.length > 0 && (
            <>
              <h2>Technical notes</h2>
              <ul>{p.notes.map((n) => <li key={n}>{n}</li>)}</ul>
            </>
          )}
        </div>
      </div>

      {gallery.length > 0 && (
        <div className={`wrap gallery${gallery[0].h > gallery[0].w ? ' phones' : ''}`}>
          {gallery.map((s) => <Figure key={s.src} shot={s} sizes="(min-width: 800px) 50vw, 100vw" />)}
        </div>
      )}

      <div className="wrap waiting"><Avatar pose="wait" /></div>
      <nav className="wrap next" aria-label="More projects">
        <p>Next project</p>
        <a href={`/work/${next.slug}`}>{next.name}</a>
        <p>{next.line}</p>
      </nav>
    </article>
  );
}
