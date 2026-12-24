import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useAnimations, useFBX, useGLTF } from '@react-three/drei';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import * as THREE from 'three';

function Haris({ paused, onReady }) {
  // The room uses the same model, and one object can't be in two scenes.
  const { scene } = useGLTF('/models/haris_tshirt.glb');
  const body = useMemo(() => {
    const copy = clone(scene);
    copy.traverse((o) => { if (o.isMesh) o.frustumCulled = false; });
    return copy;
  }, [scene]);
  const wave = useFBX('/animations/Waving.fbx').animations[0];
  const idle = useFBX('/animations/HappyIdle.fbx').animations[0];
  const clips = useMemo(() => [wave, idle].map((c, i) => Object.assign(c.clone(), { name: ['wave', 'idle'][i] })), [wave, idle]);
  const { actions, mixer } = useAnimations(clips, body);

  // Wave once on arrival, then stand.
  useEffect(() => {
    const settle = () => actions.idle.reset().play().crossFadeFrom(actions.wave, 0.6);
    actions.wave.reset().setLoop(THREE.LoopOnce).play();
    actions.wave.clampWhenFinished = true;
    mixer.addEventListener('finished', settle);
    return () => { mixer.removeEventListener('finished', settle); mixer.stopAllAction(); };
  }, [actions, mixer]);
  useEffect(() => { mixer.timeScale = paused ? 0 : 1; }, [mixer, paused]);

  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    done.current = true;
    onReady();
  });
  return <primitive object={body} rotation-y={0.25} />;
}

export default function Standing({ visible, paused, onReady }) {
  return (
    <Canvas flat dpr={[1, 2]} frameloop={visible ? 'always' : 'never'} camera={{ position: [0, 1.1, 4.7], fov: 25 }}
      onCreated={({ camera }) => camera.lookAt(0, 0.93, 0)}>
      <ambientLight intensity={1} />
      <Haris paused={paused} onReady={onReady} />
    </Canvas>
  );
}
