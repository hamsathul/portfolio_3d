import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { KeepPicture, wantsStill } from './KeepPicture.jsx';

const Standing = lazy(() => import('./Standing.jsx'));

export function Figure() {
  const box = useRef();
  const [visible, setVisible] = useState(false);
  const [run, setRun] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  // Fetch the model only when someone reaches this section, and stop drawing when they leave.
  useEffect(() => {
    if (wantsStill()) return;
    const watch = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting);
      if (e.isIntersecting) setRun(true);
    }, { threshold: 0.15 });
    watch.observe(box.current);
    return () => watch.disconnect();
  }, []);

  return (
    <div ref={box} className={ready ? 'figure is-live' : 'figure'}>
      <img src="/standing.webp" width="640" height="1000" alt="3D avatar of Haris, standing" loading="lazy" />
      {run && (
        <KeepPicture>
          <Suspense fallback={null}>
            <div className="figure-canvas" aria-hidden="true">
              <Standing visible={visible} paused={paused} onReady={() => setReady(true)} />
            </div>
          </Suspense>
        </KeepPicture>
      )}
      {ready && (
        <button type="button" className="pause" aria-pressed={paused} onClick={() => setPaused(!paused)}>
          {paused ? 'Play avatar' : 'Pause avatar'}
        </button>
      )}
    </div>
  );
}
