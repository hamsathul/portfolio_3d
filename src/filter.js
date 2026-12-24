// Every word typed must appear somewhere in the project's text.
export function filterProjects(projects, { query = '', group = 'All', liveOnly = false }) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return projects.filter((p) => {
    if (group !== 'All' && p.group !== group) return false;
    if (liveOnly && p.status !== 'Live') return false;
    const text = [p.name, p.line, p.sector, p.status, p.platforms, p.languages, p.about, ...p.features, ...p.stack]
      .join(' ')
      .toLowerCase();
    return words.every((w) => text.includes(w));
  });
}
