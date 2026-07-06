const SkeletonLine = ({ width = '100%', height = '12px' }) => (
  <div
    className="relative overflow-hidden rounded-sm bg-gray-800"
    style={{ width, height }}
  >
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.04] via-50% to-transparent bg-[length:200%_100%] animate-shimmer" />
  </div>
);

export function LoadingSkeleton({ variant = 'panel' }) {
  if (variant === 'fullscreen') {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-950">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
          <SkeletonLine width="120px" height="14px" />
        </div>
      </div>
    );
  }

  if (variant === 'panel') {
    return (
      <div className="h-full flex flex-col gap-3 p-4">
        <SkeletonLine width="40%" height="16px" />
        <div className="flex-1 flex flex-col gap-2">
          <SkeletonLine width="100%" height="10px" />
          <SkeletonLine width="85%" height="10px" />
          <SkeletonLine width="70%" height="10px" />
          <SkeletonLine width="90%" height="10px" />
        </div>
      </div>
    );
  }

  if (variant === 'chart') {
    return (
      <div className="h-full flex items-end gap-1 p-4">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="flex-1 relative overflow-hidden rounded-sm bg-gray-800"
            style={{ height: `${20 + Math.random() * 80}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.04] via-50% to-transparent bg-[length:200%_100%] animate-shimmer" />
          </div>
        ))}
      </div>
    );
  }

  return null;
}
