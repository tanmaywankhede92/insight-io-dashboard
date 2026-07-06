import { useEffect } from 'react';
import { useStore } from '@store/index';

export function useCameraStream() {
  const camera = useStore((s) => s.camera);
  const setActiveStream = useStore((s) => s.setActiveStream);
  const setStreamState = useStore((s) => s.setStreamState);
  const toggleRecording = useStore((s) => s.toggleRecording);
  const toggleMute = useStore((s) => s.toggleMute);
  const setCameraFps = useStore((s) => s.setCameraFps);
  const setBitrate = useStore((s) => s.setBitrate);

  useEffect(() => {
    const t = setTimeout(() => setStreamState('streaming'), 600);
    return () => clearTimeout(t);
  }, [camera.activeStreamId, setStreamState]);

  const onFpsUpdate = (newFps) => {
    setCameraFps(newFps);
    setBitrate(Math.round(newFps * 8));
  };

  return {
    ...camera,
    setActiveStream,
    toggleRecording,
    toggleMute,
    onFpsUpdate,
  };
}
