import { useMediaQuery } from '@hooks/useMediaQuery';
import { ErrorBoundary } from '@components/feedback/ErrorBoundary';
import { CameraPanel } from '@features/camera';
import { MapPanel } from '@features/map';
import { AlertPanel } from '@features/alerts';
import { ChartsPanel } from '@features/charts';

export function MainContent() {
  const isMobile = useMediaQuery('(max-width: 639px)');
  const isTablet = useMediaQuery('(max-width: 1023px)');

  if (isMobile) {
    return (
      <main className="flex-1 min-h-0 overflow-y-auto">
        <div className="flex flex-col gap-3 p-3">
          <div className="h-[35vh] min-h-[260px]">
            <ErrorBoundary variant="panel"><CameraPanel /></ErrorBoundary>
          </div>
          <div className="h-[35vh] min-h-[260px]">
            <ErrorBoundary variant="panel"><MapPanel /></ErrorBoundary>
          </div>
          <div className="min-h-[200px]">
            <ErrorBoundary variant="panel"><AlertPanel /></ErrorBoundary>
          </div>
          <div className="min-h-[200px]">
            <ErrorBoundary variant="panel"><ChartsPanel /></ErrorBoundary>
          </div>
        </div>
      </main>
    );
  }

  if (isTablet) {
    return (
      <main className="flex-1 min-h-0 overflow-y-auto">
        <div className="flex flex-col gap-3 p-3">
          <div className="h-[45vh] min-h-[320px] grid grid-cols-2 gap-3">
            <ErrorBoundary variant="panel"><CameraPanel /></ErrorBoundary>
            <ErrorBoundary variant="panel"><MapPanel /></ErrorBoundary>
          </div>
          <ErrorBoundary variant="panel"><AlertPanel /></ErrorBoundary>
          <ErrorBoundary variant="panel"><ChartsPanel /></ErrorBoundary>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 min-h-0 overflow-hidden">
      <div className="h-full grid grid-cols-12 gap-4 p-4" style={{ gridTemplateRows: '2fr 1fr' }}>
        <div className="col-span-6">
          <ErrorBoundary variant="panel"><CameraPanel /></ErrorBoundary>
        </div>
        <div className="col-span-6">
          <ErrorBoundary variant="panel"><MapPanel /></ErrorBoundary>
        </div>
        <div className="col-span-4">
          <ErrorBoundary variant="panel"><AlertPanel /></ErrorBoundary>
        </div>
        <div className="col-span-8">
          <ErrorBoundary variant="panel"><ChartsPanel /></ErrorBoundary>
        </div>
      </div>
    </main>
  );
}


