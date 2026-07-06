import { CAMERA_STREAMS } from '@shared/constants/cameraConfig';
import { classNames } from '@utils/classNames';

export function CameraSelector({ activeStreamId, onSelect }) {
  return (
    <select
      value={activeStreamId}
      onChange={(e) => onSelect(e.target.value)}
      className={classNames(
        'bg-gray-800 text-gray-200 text-xs font-mono rounded border border-gray-700',
        'px-2 py-1 cursor-pointer',
        'focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent',
        'appearance-none',
      )}
      aria-label="Select camera stream"
    >
      {CAMERA_STREAMS.map((stream) => (
        <option key={stream.id} value={stream.id}>
          {stream.name} — {stream.resolution} @ {stream.fps}fps
        </option>
      ))}
    </select>
  );
}
