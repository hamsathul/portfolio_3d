import { Header, Footer } from './components/Chrome.jsx';
import { Avatar } from './components/Avatar.jsx';
import { Home } from './components/Home.jsx';
import { Project } from './components/Project.jsx';
import { togglePause, useMotion } from './motion.js';
import { resolve } from './routes.js';

function PauseButton() {
  const { paused, moving } = useMotion();
  if (moving === 0) return null;
  return <button type="button" className="pause" aria-pressed={paused} onClick={togglePause}>{paused ? 'Play' : 'Pause'}<span> animation</span></button>;
}

export default function App({ pathname }) {
  const route = resolve(pathname);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header home={route.path === '/'} />
      <main id="main">
        {route.path === '/' ? <Home /> : route.project ? <Project project={route.project} /> : (
          <div className="wrap missing">
            <h1>There's no page here</h1>
            <p>The address may have changed. <a href="/#work">See all projects</a> or <a href="/">go to the home page</a>.</p>
            <Avatar pose="fall" />
          </div>
        )}
      </main>
      <Footer />
      <PauseButton />
    </>
  );
}
