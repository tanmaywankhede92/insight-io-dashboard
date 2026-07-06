import { Button } from '@components/ui';
import { COLOR_MODES, POINT_COUNT_OPTIONS } from '@shared/constants/mapConfig';
import { classNames } from '@utils/classNames';

function ResetIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 8a6 6 0 0 1 10.47-4M14 8a6 6 0 0 1-10.47 4" />
      <path d="M12 2v3.5H15.5" />
    </svg>
  );
}

function AutoRotateOnIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="8" r="6" />
      <path d="M8 2v3M8 11v3M2 8h3M11 8h3" />
    </svg>
  );
}

function AutoRotateOffIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="8" cy="8" r="6" strokeDasharray="2 4" />
      <path d="M4 4l8 8" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="12" height="12" />
      <path d="M2 6h12M2 10h12M6 2v12M10 2v12" />
    </svg>
  );
}

export function MapControls({
  autoRotate,
  showGrid,
  colorMode,
  pointSize,
  onToggleAutoRotate,
  onToggleGrid,
  onColorModeChange,
  onPointSizeChange,
  onReset,
}) {
  return (
    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-gray-950/80 rounded-lg px-2 py-1.5 border border-gray-800 backdrop-blur-sm">
      <Button
        variant="ghost"
        size="sm"
        className="text-gray-300"
        onClick={onReset}
        aria-label="Reset view"
      >
        <ResetIcon />
      </Button>

      <span className="w-px h-5 bg-gray-800" />

      <Button
        variant="ghost"
        size="sm"
        className={autoRotate ? 'text-cyan-400' : 'text-gray-300'}
        onClick={onToggleAutoRotate}
        aria-label={autoRotate ? 'Disable auto-rotate' : 'Enable auto-rotate'}
      >
        {autoRotate ? <AutoRotateOnIcon /> : <AutoRotateOffIcon />}
      </Button>

      <Button
        variant="ghost"
        size="sm"
        className={showGrid ? 'text-gray-300' : 'text-gray-600'}
        onClick={onToggleGrid}
        aria-label={showGrid ? 'Hide grid' : 'Show grid'}
      >
        <GridIcon />
      </Button>

      <span className="w-px h-5 bg-gray-800" />

      <select
        value={colorMode}
        onChange={(e) => onColorModeChange(e.target.value)}
        className="bg-gray-800 text-gray-200 text-[11px] font-mono rounded border border-gray-700 px-1.5 py-1 appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400"
        aria-label="Color mode"
      >
        {COLOR_MODES.map((mode) => (
          <option key={mode.id} value={mode.id}>
            {mode.label}
          </option>
        ))}
      </select>

      <select
        value={pointSize}
        onChange={(e) => onPointSizeChange(parseFloat(e.target.value))}
        className="bg-gray-800 text-gray-200 text-[11px] font-mono rounded border border-gray-700 px-1.5 py-1 appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400"
        aria-label="Point size"
      >
        <option value={0.03}>Small</option>
        <option value={0.06}>Medium</option>
        <option value={0.1}>Large</option>
      </select>
    </div>
  );
}
