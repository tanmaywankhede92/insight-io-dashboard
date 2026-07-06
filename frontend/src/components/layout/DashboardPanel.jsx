import { LoadingSkeleton } from '@components/feedback/LoadingSkeleton';
import { ErrorFallback } from '@components/feedback/ErrorFallback';
import { EmptyState } from '@components/feedback/EmptyState';

export function DashboardPanel({
  title,
  icon,
  children,
  isLoading = false,
  error = null,
  isEmpty = false,
  emptyMessage = 'No data available',
  emptyAction,
  onRetry,
  actions,
  className = '',
}) {
  return (
    <div className={`h-full bg-gray-900 border border-gray-800 rounded-lg flex flex-col overflow-hidden hover:border-gray-700 transition-colors duration-200 ${className}`}>
      <div className="h-11 flex items-center justify-between px-4 border-b border-gray-800 flex-shrink-0">
        <div className="flex items-center gap-2">
          {icon && <span className="text-sm text-gray-400">{icon}</span>}
          <span className="text-sm font-semibold text-gray-100">{title}</span>
        </div>
        {actions && <div className="flex items-center gap-1">{actions}</div>}
      </div>

      <div className="flex-1 min-h-0">
        {isLoading ? (
          <LoadingSkeleton variant="panel" />
        ) : error ? (
          <ErrorFallback message={error.message || 'Something went wrong'} onRetry={onRetry} />
        ) : isEmpty ? (
          <EmptyState message={emptyMessage} action={emptyAction} />
        ) : (
          <div className="h-full p-3 overflow-auto">{children}</div>
        )}
      </div>
    </div>
  );
}
