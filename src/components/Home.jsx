import { Avatar } from './Avatar.jsx';
import { Hero } from './Hero.jsx';
import { Shot } from './Shot.jsx';
import { Register } from './Register.jsx';
import { Contact } from './Contact.jsx';
import { bySlug } from '../routes.js';
import { awards, career, earlier, featured, school42, services, training } from '../data/profile.js';

function Featured() {
  return (
    <section className="wrap featured" aria-labelledby="featured-title">
      <h2 id="featured-title">Start with these six</h2>
      <ul>
        {featured.map(({ slug, proof }, i) => {
          const p = bySlug[slug];
          return (
            <li key={slug}>
              <a href={`/work/${slug}`}>
                <Shot shot={p.shots[0]} alt="" sizes={i === 0 ? '(min-width: 800px) 60vw, 100vw' : '(min-width: 800px) 50vw, 100vw'} />
                <div>
                  {i === 0 && <Avatar pose="look" />}
                  {p.shots[0].caption.includes('AI-generated') && <p className="made-by-ai">Illustration made with AI</p>}
                  <h3>{p.name}</h3>
                  <p className="proof">{proof}</p>
                  <p>{p.line}</p>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="services-top">
          <h2 id="services-title">What you can hire me for</h2>
          <Avatar pose="stand" />
        </div>
        <dl>
          {services.map((s) => (
            <div key={s.title}>
              <dt>{s.title}</dt>
              <dd>
                <p>{s.text}</p>
                <p className="examples">
                  For example:{' '}
                  {s.examples.map((slug, i) => (
                    <span key={slug}>{i > 0 && ', '}<a href={`/work/${slug}`}>{bySlug[slug].name}</a></span>
                  ))}
                </p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Background() {
  return (
    <section id="background" className="background" aria-labelledby="background-title">
      <div className="wrap">
        <div className="background-intro">
          <h2 id="background-title">From accident investigation to AI</h2>
          <p>
            My first job in aviation safety was working out why aircraft had failed. It taught me to test for failure
            before trusting a system, and to write things down so someone else can run them.
          </p>
          <Avatar pose="welcome" alt="3D avatar of Haris" />
        </div>
        <ol className="route">
          {career.map((c) => (
            <li key={c.role + c.place}>
              <p className="years">{c.years}</p>
              <h3>{c.role}</h3>
              <p className="place">{c.url ? <a href={c.url}>{c.place}</a> : c.place}</p>
              {c.text && <p>{c.text}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section className="wrap credentials" aria-label="Awards and training">
      <div>
        <h2>Awards</h2>
        <ul>{awards.map((a) => <li key={a.name}><strong>{a.result}</strong> {a.name}</li>)}</ul>
      </div>
      <div>
        <h2>Certificates and study</h2>
        <ul>{training.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <Avatar pose="sit" />
    </section>
  );
}

function SmallList({ title, items }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {items.map((p) => (
          <li key={p.name}>{p.url ? <a href={p.url}>{p.name}</a> : <span>{p.name}</span>} {p.text}</li>
        ))}
      </ul>
    </div>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <Featured />
      <Register />
      <section className="wrap earlier" aria-labelledby="earlier-title">
        <h2 id="earlier-title">Earlier and smaller projects</h2>
        <div className="earlier-lists">
          <SmallList title="Hackathons, websites and first apps" items={earlier} />
          <SmallList title="42 Abu Dhabi coursework" items={school42} />
        </div>
      </section>
      <Services />
      <Background />
      <Credentials />
      <Contact />
    </>
  );
}
