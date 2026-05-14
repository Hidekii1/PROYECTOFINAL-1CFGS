// Blueprint-style 3D scene: wireframe server tower + nodes, cobalt + ink lines.
// No JSX (avoids babel-plugin/three-fiber conflict).
import { createElement as h, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const COBALT = '#1F2BF7';
const INK = '#0B0B10';
const LIME = '#C6FF3D';
const CORAL = '#FF4D2E';

function WireServer({ pointer }: { pointer: MutableRefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Group>(null);

  useFrame((_s, dt) => {
    if (!group.current) return;
    const ty = pointer.current.x * 0.65;
    const tx = -pointer.current.y * 0.35;
    group.current.rotation.y += (ty - group.current.rotation.y) * 0.06;
    group.current.rotation.x += (tx - group.current.rotation.x) * 0.06;
    group.current.rotation.y += dt * 0.16;
    if (ring.current) ring.current.rotation.z += dt * 0.5;
  });

  const slabs = useMemo(() => [0, 1, 2, 3, 4], []);

  const slabMeshes = slabs.map((i) =>
    h(
      Float,
      { key: 'sl' + i, speed: 1.0 + i * 0.1, rotationIntensity: 0.06, floatIntensity: 0.2 },
      // Filled cobalt block (semi-transparent)
      h(
        'mesh',
        { position: [0, (i - 2) * 0.62, 0] },
        h('boxGeometry', { args: [1.6, 0.5, 1.2] }),
        h('meshBasicMaterial', { color: i === 2 ? LIME : COBALT, transparent: true, opacity: i === 2 ? 0.6 : 0.18 })
      ),
      // Wireframe outline (ink)
      h(
        'lineSegments',
        { position: [0, (i - 2) * 0.62, 0] },
        h('edgesGeometry', { args: [new THREE.BoxGeometry(1.6, 0.5, 1.2)] }),
        h('lineBasicMaterial', { color: INK, linewidth: 1 })
      ),
      // LED strip
      h(
        'mesh',
        { position: [0.81, (i - 2) * 0.62, 0] },
        h('boxGeometry', { args: [0.03, 0.42, 1.0] }),
        h('meshBasicMaterial', { color: i % 2 === 0 ? CORAL : LIME })
      )
    )
  );

  const orbiters = [0, 1, 2, 3, 4, 5].map((i) => {
    const angle = (i / 6) * Math.PI * 2;
    const r = 2.8;
    const palette = [CORAL, COBALT, LIME, INK, COBALT, CORAL];
    return h(
      Float,
      { key: 'o' + i, speed: 1.4, rotationIntensity: 0.4, floatIntensity: 0.8 },
      // Solid node
      h(
        'mesh',
        { position: [Math.cos(angle) * r, Math.sin(angle) * 0.4, Math.sin(angle) * r] },
        h('icosahedronGeometry', { args: [0.22, 0] }),
        h('meshBasicMaterial', { color: palette[i] })
      ),
      // Wireframe overlay (ink)
      h(
        'lineSegments',
        { position: [Math.cos(angle) * r, Math.sin(angle) * 0.4, Math.sin(angle) * r] },
        h('edgesGeometry', { args: [new THREE.IcosahedronGeometry(0.22, 0)] }),
        h('lineBasicMaterial', { color: INK })
      )
    );
  });

  return h(
    'group',
    { ref: group, position: [2.8, -0.2, 0], scale: 0.95 },
    h('group', null, ...slabMeshes),
    h('group', { ref: ring }, ...orbiters),
    // Wire rings
    h(
      'mesh',
      { rotation: [Math.PI / 2.2, 0, 0] },
      h('torusGeometry', { args: [3.0, 0.008, 16, 96] }),
      h('meshBasicMaterial', { color: COBALT })
    ),
    h(
      'mesh',
      { rotation: [Math.PI / 1.8, Math.PI / 6, 0] },
      h('torusGeometry', { args: [3.5, 0.006, 16, 96] }),
      h('meshBasicMaterial', { color: INK, transparent: true, opacity: 0.5 })
    )
  );
}

export default function SceneContent({ pointer }: { pointer: MutableRefObject<{ x: number; y: number }> }) {
  return h(
    'group',
    null,
    h('ambientLight', { intensity: 1.5 }),
    h(WireServer, { pointer })
  );
}
