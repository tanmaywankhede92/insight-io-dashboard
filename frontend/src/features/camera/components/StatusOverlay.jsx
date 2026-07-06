import { StatusDot } from '@components/ui';
import { classNames } from '@utils/classNames';

export function StatusOverlay({ streamState, fps, resolution, isRecording }) {
  const connectionColor =
    streamState === 'streaming' ? 'green' : streamState === 'connecting' ? 'yellow' : 'red';

  return (
    <>
      <div className="absolute top-2 left-2 flex items-center gap-2 pointer-events-none">
        <div className="flex items-center gap-1.5 bg-gray-950/70 px-2 py-1 rounded text-[11px] font-mono text-gray-400 border border-gray-800">
          <StatusDot color={connectionColor} pulse={streamState === 'connecting'} />
          <span>{fps || '-'} FPS</span>
        </div>
        <div className="bg-gray-950/70 px-2 py-1 rounded text-[11px] font-mono text-gray-400 border border-gray-800">
          {resolution}
        </div>
      </div>
      <div className="absolute top-2 right-2 flex items-center gap-2 pointer-events-none">
        {isRecording && (
          <div className="flex items-center gap-1.5 bg-gray-950/70 px-2 py-1 rounded border border-red-500/30">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[11px] font-mono text-red-400">REC</span>
          </div>
        )}
      </div>
    </>
  );
}
