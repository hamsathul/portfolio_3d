import { useMemo, useState } from 'react';
import { projects } from '../routes.js';
import { filterProjects } from '../filter.js';
import { Avatar } from './Avatar.jsx';
import { Shot } from './Shot.jsx';

const FIRST = 12;
const groups = ['All', ...new Set(projects.map((p) => p.group))];
const live = projects.filter((p) => p.status === 'Live').length;

export function Register() {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('All');
  const [liveOnly, setLiveOnly] = useState(false);
  const [all, setAll] = useState(false);

  const found = useMemo(() => new Set(filterProjects(projects, { query, group, liveOnly })), [query, group, liveOnly]);
  const filtering = query.trim() !== '' || group !== 'All' || liveOnly;
  const short = !filtering && !all;
  const clear = () => { setQuery(''); setGroup('All'); setLiveOnly(false); };

  // Rows are hidden rather than removed, so every project link is in the page for search engines.
  let shown = 0;
  return (
    <section id="work" className="wrap register" aria-labelledby="work-title">
      <h2 id="work-title">All the work</h2>
      <p className="register-intro">{projects.length} projects, {live} of them live. Search by industry, feature or technology.</p>

      <div className="filters">
        <label className="search">
          <span>Search projects</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try “real estate” or “WhatsApp”" />
        </label>
        <div className="groups" role="group" aria-label="Type of project">
          {groups.map((g) => (
            <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)}>{g}</button>
          ))}
        </div>
        <label className="live"><input type="checkbox" checked={liveOnly} onChange={(e) => setLiveOnly(e.target.checked)} /> Live only</label>
      </div>

      <p className="count" role="status">{filtering ? `${found.size} ${found.size === 1 ? 'project matches' : 'projects match'}` : ''}</p>

      <div className="on-the-list"><Avatar pose="kneel" /></div>
      <ul className="rows">
        {projects.map((p) => {
          const visible = found.has(p) && (!short || shown < FIRST);
          if (visible) shown += 1;
          return (
            <li key={p.slug} hidden={!visible}>
              <a href={`/work/${p.slug}`}>
                <span className="thumb">{p.shots[0] && <Shot shot={p.shots[0]} alt="" sizes="128px" />}</span>
                <span className="row-main"><strong>{p.name}</strong><span>{p.line}</span></span>
                <span className="row-sector">{p.sector}</span>
                <span className="status" data-status={p.status}>{p.status}</span>
              </a>
            </li>
          );
        })}
      </ul>

      {found.size === 0 && (
        <p className="none">Nothing matches that. Try a broader word, or <button type="button" className="textlink" onClick={clear}>clear the filters</button>.</p>
      )}
      {short && <button type="button" className="button" onClick={() => setAll(true)}>Show all {projects.length} projects</button>}
    </section>
  );
}
