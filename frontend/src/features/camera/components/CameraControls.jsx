import { Button } from '@components/ui';

function RecordIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
      <circle cx="8" cy="8" r="5" />
    </svg>
  );
}

function StopIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
      <rect x="3" y="3" width="10" height="10" rx="1" />
    </svg>
  );
}

function FullscreenEnterIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2H2v4M10 2h4v4M6 14H2v-4M10 14h4v-4" />
    </svg>
  );
}

function FullscreenExitIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 6h4V2M14 6h-4V2M2 10h4v4M14 10h-4v4" />
    </svg>
  );
}

function SnapshotIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3l1-2h4l1 2h3a1 1 0 0 1 1 1z" />
      <circle cx="8" cy="7.5" r="2.5" />
    </svg>
  );
}

export function CameraControls({
  isRecording,
  isFullscreen,
  onToggleRecording,
  onToggleFullscreen,
  onSnapshot,
}) {
  return (
    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-gray-950/80 rounded-lg px-2 py-1.5 border border-gray-800 backdrop-blur-sm">
      <Button
        variant="ghost"
        size="sm"
        className={isRecording ? 'text-red-400 hover:text-red-300' : 'text-gray-300'}
        onClick={onToggleRecording}
        aria-label={isRecording ? 'Stop recording' : 'Start recording'}
      >
        {isRecording ? <StopIcon /> : <RecordIcon />}
      </Button>

      <span className="w-px h-5 bg-gray-800" />

      <Button
        variant="ghost"
        size="sm"
        className="text-gray-300"
        onClick={onSnapshot}
        aria-label="Take snapshot"
      >
        <SnapshotIcon />
      </Button>

      <span className="w-px h-5 bg-gray-800" />

      <Button
        variant="ghost"
        size="sm"
        className="text-gray-300"
        onClick={onToggleFullscreen}
        aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
      >
        {isFullscreen ? <FullscreenExitIcon /> : <FullscreenEnterIcon />}
      </Button>
    </div>
  );
}
