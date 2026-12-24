import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useAnimations, useFBX, useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { useMotion, useMoving } from '../motion.js';

function Office() {
  const { scene } = useGLTF('/models/scene.gltf');
  const baked = useTexture('/textures/baked.jpg');

  useMemo(() => {
    baked.flipY = false;
    baked.colorSpace = THREE.SRGBColorSpace;
    const solid = new THREE.MeshStandardMaterial({ map: baked });
    const glass = new THREE.MeshStandardMaterial({ map: baked, transparent: true, opacity: 0.25 });
    scene.traverse((o) => {
      // mesh434900071_5 keeps the plain material it was modelled with.
      if (!o.isMesh || o.name === 'mesh434900071_5') return;
      o.material = o.name === 'Plane001_3' ? glass : solid;
    });
  }, [scene, baked]);

  return <primitive object={scene} />;
}

function Haris() {
  const { paused } = useMotion();
  const { scene } = useGLTF('/models/haris_tshirt.glb');
  const { animations } = useFBX('/animations/Typing.fbx');
  const { actions, names, mixer } = useAnimations(animations, scene);

  useEffect(() => {
    scene.traverse((o) => { if (o.isMesh) o.frustumCulled = false; });
    actions[names[0]]?.play();
  }, [scene, actions, names]);
  useEffect(() => { mixer.timeScale = paused ? 0 : 1; }, [mixer, paused]);

  return (
    <group position={[-0.05, 0.23, -0.673]} rotation={[-Math.PI, 0.53, -Math.PI]}>
      <primitive object={scene} />
    </group>
  );
}

function Ready({ onReady }) {
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    done.current = true;
    onReady();
  });
  return null;
}

export default function Room({ onReady }) {
  const box = useRef();
  const [visible, setVisible] = useState(true);
  useMoving(visible);

  // Stop drawing once the hero has scrolled away.
  useEffect(() => {
    const watch = new IntersectionObserver((changes) => setVisible(changes.at(-1).isIntersecting));
    watch.observe(box.current);
    return () => watch.disconnect();
  }, []);

  return (
    <div ref={box} className="room-canvas" aria-hidden="true">
      <Canvas flat dpr={[1, 1.75]} frameloop={visible ? 'always' : 'never'} camera={{ position: [0, 3, 10], fov: 40 }}
        onCreated={({ camera }) => camera.lookAt(0, 1.35, 0)}>
        <ambientLight intensity={1} />
        <group rotation-y={-Math.PI / 4}>
          <Office />
          <Haris />
        </group>
        <Ready onReady={onReady} />
      </Canvas>
    </div>
  );
}
