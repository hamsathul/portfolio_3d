import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { useFBX, useGLTF } from '@react-three/drei';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import * as THREE from 'three';
import { setSeated, useMotion, useMoving } from '../motion.js';
import { poses } from '../poses.js';

// There is one avatar for the whole page. While he travels, his canvas sits in a layer fixed to the screen. When he
// lands it moves inside the section he landed in, so he scrolls with the page exactly.
const FALL = 'Falling_Idle';
const SECONDS = 0.95;
const SIZE = 560; // canvas size in CSS pixels
const SPAN = 2.6; // metres the canvas shows
const BELOW = 0.2; // metres of that below the floor
const FOV = 25;
const PER_METRE = SIZE / SPAN;
const FLOOR = SIZE - BELOW * PER_METRE;
const DISTANCE = SPAN / 2 / Math.tan((FOV * Math.PI) / 360);

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

// Where his feet go in a section, measured from the given corner, and how many pixels make a metre.
function spotIn(el, left, top, width, height) {
  const { view, x = 0, y = 0, turn } = poses[el.dataset.pose];
  const scale = height / view;
  return { x: left + width / 2 - x * scale, y: top + height - (0.07 - y) * scale, scale, turn };
}
const onScreen = (el) => { const r = el.getBoundingClientRect(); return spotIn(el, r.left, r.top, r.width, r.height); };

function share(el) {
  const r = el.getBoundingClientRect();
  return r.height ? (Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0)) / r.height : 0;
}

// The section he should be in: the one nearest the middle of the screen, with a preference for staying put.
function choose(current) {
  let best = null;
  let bestScore = Infinity;
  for (const el of document.querySelectorAll('[data-pose]')) {
    if (share(el) < 0.35 || (el.dataset.pose === 'desk' && !el.closest('.is-live'))) continue;
    const r = el.getBoundingClientRect();
    const score = Math.abs(r.top + r.height / 2 - window.innerHeight * 0.55) - (el === current ? 90 : 0);
    if (score < bestScore) { best = el; bestScore = score; }
  }
  return best;
}

function Clip({ file, clips }) {
  const { animations } = useFBX(`/animations/${file}.fbx`);
  useEffect(() => { clips.current[file] = animations[0]; }, [animations, clips, file]);
  return null;
}

function Body({ trip, place, clips, onReady }) {
  const { paused } = useMotion();
  const { scene } = useGLTF('/models/haris_tshirt.glb');
  const body = useMemo(() => {
    const copy = clone(scene);
    copy.traverse((o) => { if (o.isMesh) o.frustumCulled = false; });
    return copy;
  }, [scene]);
  const mixer = useMemo(() => new THREE.AnimationMixer(body), [body]);
  const playing = useRef(null);
  const frames = useRef(0);

  const play = (file, fade, once) => {
    const next = mixer.clipAction(clips.current[file]);
    if (playing.current === next) return;
    next.reset().setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, once ? 1 : Infinity);
    next.clampWhenFinished = Boolean(once);
    next.play();
    if (playing.current && fade) next.crossFadeFrom(playing.current, fade);
    else playing.current?.stop();
    playing.current = next;
  };

  useEffect(() => {
    const settle = () => {
      const second = trip.current.el && poses[trip.current.el.dataset.pose].clips[1];
      if (second && trip.current.posed && clips.current[second]) play(second, 0.6);
    };
    mixer.addEventListener('finished', settle);
    return () => { mixer.removeEventListener('finished', settle); mixer.stopAllAction(); };
  }, [mixer]);

  useFrame((_, delta) => {
    const go = trip.current;
    if (!go.el) {
      if (clips.current[FALL]) onReady();
      return;
    }
    const step = Math.min(delta, 0.05);
    const files = poses[go.el.dataset.pose].clips;
    const loaded = files.every((f) => clips.current[f]);

    if (go.moving) {
      if (clips.current[FALL] && !go.posed) play(FALL, 0.2);
      go.time = paused ? 1 : Math.min(1, go.time + step / SECONDS);
      const target = onScreen(go.el);
      const t = ease(go.time);
      go.at = Object.fromEntries(Object.keys(target).map((k) => [k, mix(go.from[k], target[k], t)]));
      place(go.at);
    }
    // Start straightening up just before he touches down.
    if (!go.posed && loaded && (!go.moving || go.time > 0.7)) {
      go.posed = true;
      play(files[0], paused || !go.moving ? 0 : 0.35, files.length > 1);
      if (paused) mixer.update(0.3);
    }
    if (go.moving && go.time === 1) go.land();
    body.rotation.y = go.at.turn;
    if (!paused) mixer.update(step);
    if (playing.current && ++frames.current === 2) onReady();
  });
  return <primitive object={body} />;
}

export default function Traveller() {
  const layer = useRef();
  const clips = useRef({});
  const trip = useRef({ el: null });
  const [ready, setReady] = useState(false);
  const isReady = useRef(false);
  const [running, setRunning] = useState(true);
  const [files, setFiles] = useState([FALL]);
  const host = useMemo(() => Object.assign(document.createElement('div'), { className: 'traveller' }), []);
  useMoving(ready && running);

  const nowReady = () => { isReady.current = true; setReady(true); };

  const place = ({ x, y, scale }) => {
    host.style.transform = `translate(${x - SIZE / 2}px, ${y - FLOOR}px) scale(${scale / PER_METRE})`;
  };

  useEffect(() => {
    host.style.transformOrigin = `50% ${FLOOR}px`;
    host.style.visibility = 'hidden';
    layer.current.append(host);
    const land = () => {
      const { el } = trip.current;
      trip.current.moving = false;
      trip.current.at = onScreen(el);
      const desk = el.dataset.pose === 'desk';
      setSeated(desk);
      host.style.visibility = desk ? 'hidden' : '';
      el.append(host);
      place(spotIn(el, 0, 0, el.offsetWidth, el.offsetHeight));
      check();
    };

    const travel = (el) => {
      const last = trip.current;
      setFiles((have) => [...new Set([...have, ...poses[el.dataset.pose].clips])]);
      // If a still picture is already showing here, take its place. Otherwise drop in from above.
      if (!last.el && !isReady.current) {
        trip.current = { el, land, at: onScreen(el) };
        land();
        return;
      }
      // Leave from where he is now. If that has scrolled away, come in from that edge of the screen.
      const from = !last.el ? { ...onScreen(el), y: -20 } : { ...(last.moving ? last.at : onScreen(last.el)) };
      from.y = clamp(from.y, -20, window.innerHeight + 2 * from.scale);
      trip.current = { el, land, from, at: from, time: 0, moving: true, posed: false };
      layer.current.append(host);
      host.style.visibility = '';
      place(from);
      setSeated(false);
    };

    const check = () => {
      const now = trip.current;
      const el = choose(now.el);
      if (el && el !== now.el) travel(el);
      const { el: here, moving } = trip.current;
      const drawing = here ? moving || (share(here) > 0 && here.dataset.pose !== 'desk') : !isReady.current;
      setRunning(Boolean(drawing));
    };

    let queued = 0;
    const later = () => { queued ||= requestAnimationFrame(() => { queued = 0; check(); }); };
    const resized = () => {
      const { el, moving } = trip.current;
      if (el && !moving) place(spotIn(el, 0, 0, el.offsetWidth, el.offsetHeight));
      later();
    };
    check();
    window.addEventListener('scroll', later, { passive: true });
    window.addEventListener('resize', resized);
    // The room appears a moment after the page does, and he belongs at its desk.
    const room = document.querySelector('.room');
    const watch = new MutationObserver(later);
    if (room) watch.observe(room, { attributes: true, attributeFilter: ['class'] });
    return () => {
      cancelAnimationFrame(queued);
      watch.disconnect();
      window.removeEventListener('scroll', later);
      window.removeEventListener('resize', resized);
      host.remove();
      setSeated(true);
    };
  }, [host]);

  // He replaces the still pictures once he can be drawn.
  useEffect(() => {
    document.documentElement.classList.toggle('has-traveller', ready);
    return () => document.documentElement.classList.remove('has-traveller');
  }, [ready]);

  return (
    <div ref={layer} className="traveller-layer" aria-hidden="true">
      {createPortal(
        <Canvas flat dpr={[1, 2]} frameloop={running ? 'always' : 'never'} resize={{ offsetSize: true, scroll: false }}
          camera={{ position: [0, SPAN / 2 - BELOW, DISTANCE], rotation: [0, 0, 0], fov: FOV }}
          onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', () => setReady(false))}>
          <ambientLight intensity={1} />
          <Suspense fallback={null}>
            <Body trip={trip} place={place} clips={clips} onReady={nowReady} />
          </Suspense>
          {files.map((f) => <Suspense key={f} fallback={null}><Clip file={f} clips={clips} /></Suspense>)}
        </Canvas>,
        host,
      )}
    </div>
  );
}
