import { useRef, useMemo, useEffect } from 'react';
import { Canvas, OrbitControls, PerspectiveCamera, AdaptiveDpr } from '@lib/three.js';
import * as THREE from 'three';

function PointCloudGeometry({ positions, colors, pointSize }) {
  const ref = useRef(null);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [positions, colors]);

  useEffect(() => {
    if (ref.current) {
      ref.current.geometry = geometry;
    }
  }, [geometry]);

  return (
    <points ref={ref} geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        size={pointSize}
        vertexColors
        sizeAttenuation
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Grid({ show }) {
  if (!show) return null;
  return (
    <gridHelper
      args={[20, 20, '#1e293b', '#0f172a']}
      position={[0, -4, 0]}
    />
  );
}

export function PointCloudViewer({ positions, colors, pointSize, autoRotate, showGrid, regenKey }) {
  const controlsRef = useRef(null);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  }, [regenKey]);

  return (
    <Canvas dpr={[1, 1.5]} gl={{ antialias: false, alpha: false }}>
      <color attach="background" args={['#030712']} />
      <AdaptiveDpr pixelated />

      <PerspectiveCamera makeDefault position={[8, 6, 8]} fov={55} />

      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 15, 10]} intensity={0.6} />

      <PointCloudGeometry
        positions={positions}
        colors={colors}
        pointSize={pointSize}
      />

      <Grid show={showGrid} />

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.08}
        autoRotate={autoRotate}
        autoRotateSpeed={0.8}
        minDistance={2}
        maxDistance={30}
        target={[0, 0, 0]}
      />
    </Canvas>
  );
}
