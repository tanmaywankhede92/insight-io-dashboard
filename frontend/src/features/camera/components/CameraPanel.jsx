import { useCallback, useEffect, useRef, useState } from 'react';
import { DashboardPanel } from '@components/layout/DashboardPanel';
import { useStore } from '@store/index';
import { useCameraStream } from '../hooks/useCameraStream';
import { VideoPlayer } from './VideoPlayer';
import { StatusOverlay } from './StatusOverlay';
import { CameraControls } from './CameraControls';
import { CameraSelector } from './CameraSelector';

export function CameraPanel() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const isFullscreenPanel = useStore((s) => s.ui.fullscreenPanel === 'camera');
  const setFullscreen = useStore((s) => s.setFullscreen);
  const exitFullscreen = useStore((s) => s.exitFullscreen);
  const panelRef = useRef(null);

  const {
    activeStreamId,
    streamState,
    isRecording,
    fps,
    bitrate,
    setActiveStream,
    toggleRecording,
    onFpsUpdate,
  } = useCameraStream();

  const handleSnapshot = useCallback(() => {
    const canvas = panelRef.current?.querySelector('canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `snapshot-${activeStreamId}-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }, [activeStreamId]);

  const handleToggleFullscreen = useCallback(() => {
    if (isFullscreenPanel) {
      exitFullscreen();
    } else {
      setFullscreen('camera');
    }
    setIsFullscreen((prev) => !prev);
  }, [isFullscreenPanel, setFullscreen, exitFullscreen]);

  const resolution =
    activeStreamId === 'front'
      ? '1920x1080'
      : activeStreamId === 'thermal'
        ? '640x480'
        : '1280x720';

  return (
    <div ref={panelRef} className="h-full">
      <DashboardPanel
        title="Camera Feed"
        actions={<CameraSelector activeStreamId={activeStreamId} onSelect={setActiveStream} />}
      >
        <div className="relative w-full h-full rounded overflow-hidden">
          <VideoPlayer
            streamState={streamState}
            isRecording={isRecording}
            onFpsUpdate={onFpsUpdate}
          />
          <StatusOverlay
            streamState={streamState}
            fps={fps}
            resolution={resolution}
            isRecording={isRecording}
          />
          <CameraControls
            isRecording={isRecording}
            isFullscreen={isFullscreen}
            onToggleRecording={toggleRecording}
            onToggleFullscreen={handleToggleFullscreen}
            onSnapshot={handleSnapshot}
          />
        </div>
      </DashboardPanel>
    </div>
  );
}
