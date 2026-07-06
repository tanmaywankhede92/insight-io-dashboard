import { useStore } from '@store/index';
import { DashboardPanel } from '@components/layout/DashboardPanel';
import { LoadingSkeleton } from '@components/feedback/LoadingSkeleton';
import { usePointCloud } from '../hooks/usePointCloud';
import { PointCloudViewer } from './PointCloudViewer';
import { MapControls } from './MapControls';

export function MapPanel() {
  const { positions, colors, isLoading, regenKey } = usePointCloud();
  const pointSize = useStore((s) => s.map.pointSize);
  const autoRotate = useStore((s) => s.map.autoRotate);
  const showGrid = useStore((s) => s.map.showGrid);
  const colorMode = useStore((s) => s.map.colorMode);
  const pointCount = useStore((s) => s.map.pointCount);
  const setPointSize = useStore((s) => s.setPointSize);
  const toggleAutoRotate = useStore((s) => s.toggleAutoRotate);
  const toggleGrid = useStore((s) => s.toggleGrid);
  const setColorMode = useStore((s) => s.setColorMode);
  const resetMapView = useStore((s) => s.resetMapView);

  return (
    <DashboardPanel
      title="3D Map"
      className="relative"
      actions={
        <span className="text-[11px] font-mono text-gray-500">
          {(pointCount / 1000).toFixed(0)}K pts
        </span>
      }
    >
      {isLoading ? (
        <LoadingSkeleton variant="panel" />
      ) : (
        <div className="relative w-full h-full rounded overflow-hidden">
          <PointCloudViewer
            positions={positions}
            colors={colors}
            pointSize={pointSize}
            autoRotate={autoRotate}
            showGrid={showGrid}
            regenKey={regenKey}
          />
          <MapControls
            autoRotate={autoRotate}
            showGrid={showGrid}
            colorMode={colorMode}
            pointSize={pointSize}
            onToggleAutoRotate={toggleAutoRotate}
            onToggleGrid={toggleGrid}
            onColorModeChange={setColorMode}
            onPointSizeChange={setPointSize}
            onReset={resetMapView}
          />
        </div>
      )}
    </DashboardPanel>
  );
}
