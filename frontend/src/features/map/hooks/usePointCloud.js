import { useEffect, useRef, useState } from 'react';
import { useStore } from '@store/index';

function generatePointCloud(count) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const radius = 1.5 + Math.random() * 8;

    const x = radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.cos(phi) * 0.5;
    const z = radius * Math.sin(phi) * Math.sin(theta);

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    const t = (y + 4) / 8;
    colors[i * 3] = 0.08 + t * 0.92;
    colors[i * 3 + 1] = 0.15 + (1 - Math.abs(t - 0.5) * 2) * 0.6;
    colors[i * 3 + 2] = 0.85 - t * 0.7;
  }

  return { positions, colors };
}

export function usePointCloud() {
  const pointCount = useStore((s) => s.map.pointCount);
  const isLoading = useStore((s) => s.map.isLoading);
  const setMapLoading = useStore((s) => s.setMapLoading);
  const regenKey = useRef(0);

  const [data, setData] = useState(() => {
    regenKey.current++;
    return generatePointCloud(pointCount);
  });

  useEffect(() => {
    setMapLoading(true);
    regenKey.current++;
    setData(generatePointCloud(pointCount));
  }, [pointCount]);

  useEffect(() => {
    const t = setTimeout(() => setMapLoading(false), 300);
    return () => clearTimeout(t);
  }, [data]);

  return {
    ...data,
    isLoading,
    regenKey: regenKey.current,
  };
}