import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useAnimations, useFBX, useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';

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

function Haris({ paused }) {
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

const FLIGHT_SECONDS = 14;
const TAIL = new Set(['dbl_Group_022', 'dbl_Group_021', 'dbl_Group_020', 'dbl_Group_019', 'dbl_Group_006']);

// The model came in an airline's colours. Paint the tail indigo and everything else that has colour white.
function repaint(material) {
  const { r, g, b } = material.color;
  if (TAIL.has(material.name)) material.color.set('#4f46e5');
  else if (Math.max(r, g, b) - Math.min(r, g, b) > 0.05) material.color.set('#f4f7fa');
}

// One pass behind the room on load, seen over the walls and through the window.
function Plane({ paused }) {
  const { scene } = useGLTF('/models/airplane.glb');
  useMemo(() => scene.traverse((o) => { if (o.isMesh) [o.material].flat().forEach(repaint); }), [scene]);
  const ref = useRef();
  const time = useRef(0);
  useFrame((_, delta) => {
    if (paused || time.current > FLIGHT_SECONDS) return;
    time.current += Math.min(delta, 0.05);
    const t = time.current / FLIGHT_SECONDS;
    ref.current.visible = t < 1;
    ref.current.position.set(-13 + 26 * t, 2.6 + 3 * t, -9);
  });
  return <group ref={ref} scale={0.05} rotation={[0, Math.PI / 2, 0.12]} visible={false}><primitive object={scene} /></group>;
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

export default function Room({ paused, onReady }) {
  const box = useRef();
  const [visible, setVisible] = useState(true);

  // Stop drawing once the hero has scrolled away.
  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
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
          <Haris paused={paused} />
        </group>
        <Plane paused={paused} />
        <Ready onReady={onReady} />
      </Canvas>
    </div>
  );
}
