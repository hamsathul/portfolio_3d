import { Component, lazy, Suspense, useEffect, useState } from 'react';

const Room = lazy(() => import('./Room.jsx'));

// If WebGL is missing or a model fails to load, keep the still picture.
class KeepPicture extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

function canRun3D() {
  const wide = window.matchMedia('(min-width: 900px)').matches;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return wide && !calm && !navigator.connection?.saveData;
}

export function Hero() {
  const [run, setRun] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => setRun(canRun3D()), []);

  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-copy">
          <h1>I build AI systems companies run on, and train the people who use them.</h1>
          <p>
            I'm Hamsathul Haris, a consultant and engineer in Abu Dhabi. I used to investigate aircraft accidents, so I
            look for how a system will fail before I trust it.
          </p>
          <p className="actions">
            <a className="button" href="#contact">Start a conversation</a>
            <a className="button quiet" href="#work">See all the work</a>
          </p>
        </div>
      </div>
      <div className={ready ? 'room is-live' : 'room'}>
        <img src="/room.webp" width="1400" height="1256" alt="3D scene of Haris working at a desk in a small office with a palm tree" fetchpriority="high" />
        {run && (
          <KeepPicture>
            <Suspense fallback={null}>
              <Room paused={paused} onReady={() => setReady(true)} />
            </Suspense>
          </KeepPicture>
        )}
        {ready && (
          <button type="button" className="pause" aria-pressed={paused} onClick={() => setPaused(!paused)}>
            {paused ? 'Play animation' : 'Pause animation'}
          </button>
        )}
      </div>
    </section>
  );
}
