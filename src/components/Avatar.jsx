import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { KeepPicture } from './KeepPicture.jsx';
import { useMoving, wantsStill } from '../motion.js';
import { poses } from '../poses.js';

const AvatarScene = lazy(() => import('./AvatarScene.jsx'));

export function Avatar({ pose, alt = '' }) {
  const box = useRef();
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const live = near && ready;
  useMoving(live && visible);

  // Browsers allow only a few 3D views at once, so each one exists only while it is close to the screen.
  useEffect(() => {
    if (wantsStill()) return;
    // A fast scroll can report several changes at once, oldest first. Only the last one is current.
    const closeBy = new IntersectionObserver((changes) => {
      const { isIntersecting } = changes.at(-1);
      setNear(isIntersecting);
      if (!isIntersecting) setReady(false);
    }, { rootMargin: '300px 0px' });
    const onScreen = new IntersectionObserver((changes) => setVisible(changes.at(-1).isIntersecting));
    closeBy.observe(box.current);
    onScreen.observe(box.current);
    return () => { closeBy.disconnect(); onScreen.disconnect(); };
  }, []);

  return (
    <div ref={box} className={`avatar avatar-${pose}${live ? ' is-live' : ''}`} style={{ aspectRatio: poses[pose].aspect }}>
      <img src={`/poses/${pose}.webp`} width={Math.round(700 * poses[pose].aspect)} height="700" alt={alt} loading="lazy" />
      {near && (
        <KeepPicture>
          <Suspense fallback={null}>
            <div className="avatar-canvas" aria-hidden="true">
              <AvatarScene pose={pose} visible={visible} onReady={() => setReady(true)} />
            </div>
          </Suspense>
        </KeepPicture>
      )}
    </div>
  );
}
