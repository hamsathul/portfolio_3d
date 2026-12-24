import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useAnimations, useFBX, useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { useMotion, useMoving } from '../motion.js';
import { poses } from '../poses.js';

const CHAIR = [-0.05, 0.23, -0.673];
const ROOM_TURN = -Math.PI / 4;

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
  const { paused, seated } = useMotion();
  const { scene } = useGLTF('/models/haris_tshirt.glb');
  const { animations } = useFBX('/animations/Typing.fbx');
  const { actions, names, mixer } = useAnimations(animations, scene);

  useEffect(() => {
    scene.traverse((o) => { if (o.isMesh) o.frustumCulled = false; });
    actions[names[0]]?.play();
  }, [scene, actions, names]);
  useEffect(() => { mixer.timeScale = paused ? 0 : 1; }, [mixer, paused]);

  return (
    <group visible={seated} position={CHAIR} rotation={[-Math.PI, 0.53, -Math.PI]}>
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

// Marks the chair's place on the page, so the travelling avatar knows where to get up from and sit back down.
function ChairSpot({ spot }) {
  const { camera, size } = useThree();
  const placed = useRef(null);
  // Done while drawing, because the page element isn't attached until the room has finished loading.
  useFrame(() => {
    if (placed.current === size || !spot.current) return;
    placed.current = size;
    const { view, aspect } = poses.desk;
    const chair = new THREE.Vector3(...CHAIR).applyAxisAngle(new THREE.Vector3(0, 1, 0), ROOM_TURN);
    const toPage = (y) => {
      const p = chair.clone().setY(chair.y + y).project(camera);
      return { x: ((p.x + 1) / 2) * size.width, y: ((1 - p.y) / 2) * size.height };
    };
    camera.updateMatrixWorld();
    const feet = toPage(-0.07);
    const height = feet.y - toPage(view - 0.07).y;
    Object.assign(spot.current.style, {
      left: `${feet.x - (height * aspect) / 2}px`, top: `${feet.y - height}px`, width: `${height * aspect}px`, height: `${height}px`,
    });
  });
  return null;
}

export default function Room({ onReady }) {
  const box = useRef();
  const spot = useRef();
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
        <group rotation-y={ROOM_TURN}>
          <Office />
          <Haris />
        </group>
        <ChairSpot spot={spot} />
        <Ready onReady={onReady} />
      </Canvas>
      <div ref={spot} className="chair-spot" data-pose="desk" />
    </div>
  );
}
