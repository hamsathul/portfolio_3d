import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useAnimations, useFBX, useGLTF } from '@react-three/drei';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import * as THREE from 'three';
import { useMotion } from '../motion.js';
import { poses } from '../poses.js';

const FOV = 25;

function Haris({ clips: files, turn, onReady }) {
  const { paused } = useMotion();
  // Each view needs its own copy, because one object can't be in two scenes.
  const { scene } = useGLTF('/models/haris_tshirt.glb');
  const body = useMemo(() => {
    const copy = clone(scene);
    copy.traverse((o) => { if (o.isMesh) o.frustumCulled = false; });
    return copy;
  }, [scene]);
  const loaded = useFBX(files.map((f) => `/animations/${f}.fbx`));
  const clips = useMemo(() => loaded.map((f, i) => Object.assign(f.animations[0].clone(), { name: files[i] })), [loaded, files]);
  const { actions, mixer } = useAnimations(clips, body);

  useEffect(() => {
    const [first, second] = files.map((f) => actions[f]);
    first.reset().play();
    if (!second) return () => mixer.stopAllAction();
    first.setLoop(THREE.LoopOnce).clampWhenFinished = true;
    const settle = () => second.reset().play().crossFadeFrom(first, 0.6);
    mixer.addEventListener('finished', settle);
    return () => { mixer.removeEventListener('finished', settle); mixer.stopAllAction(); };
  }, [actions, mixer, files]);
  useEffect(() => { mixer.timeScale = paused ? 0 : 1; }, [mixer, paused]);

  // The first frame is drawn before the pose is applied, so wait for the next. Keep reporting after that, because a
  // quick scroll away and back resets the parent without rebuilding this scene.
  const frames = useRef(0);
  useFrame(() => { if (++frames.current >= 3) onReady(); });
  return <primitive object={body} rotation-y={turn} />;
}

export default function AvatarScene({ pose, visible, onReady }) {
  const { clips, view, turn, x = 0, y = 0 } = poses[pose];
  // Looking straight ahead with the floor just inside the bottom edge, so he stands on whatever line is below.
  const distance = view / 2 / Math.tan((FOV * Math.PI) / 360);
  return (
    <Canvas flat dpr={[1, 2]} frameloop={visible ? 'always' : 'never'}
      camera={{ position: [x, y + view / 2 - 0.07, distance], rotation: [0, 0, 0], fov: FOV }}>
      <ambientLight intensity={1} />
      <Haris clips={clips} turn={turn} onReady={onReady} />
    </Canvas>
  );
}
