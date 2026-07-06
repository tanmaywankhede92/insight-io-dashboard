import { classNames } from '@utils/classNames';
import { timeAgo } from '@utils/formatters';

const severityConfig = {
  critical: { border: 'border-l-red-500', dot: 'bg-red-500', label: 'Critical' },
  error: { border: 'border-l-orange-500', dot: 'bg-orange-500', label: 'Error' },
  warning: { border: 'border-l-amber-500', dot: 'bg-amber-500', label: 'Warning' },
  info: { border: 'border-l-blue-500', dot: 'bg-blue-500', label: 'Info' },
};

export function AlertItem({ alert, onDismiss, onMarkRead }) {
  const config = severityConfig[alert.severity] || severityConfig.info;
  const isUnread = !alert.acknowledged;

  return (
    <div
      className={classNames(
        'group flex items-start gap-3 px-4 py-2.5 border-l-2 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900',
        config.border,
        isUnread ? 'bg-gray-800/40 hover:bg-gray-800/60' : 'hover:bg-gray-800/20',
      )}
      onClick={() => onMarkRead?.(alert.id)}
      role="button"
      tabIndex={0}
      aria-label={`${config.label} alert: ${alert.title}`}
      onKeyDown={(e) => e.key === 'Enter' && onMarkRead?.(alert.id)}
    >
      <span className={classNames('w-2 h-2 rounded-full mt-1.5 flex-shrink-0', config.dot)} />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span
            className={classNames(
              'text-sm font-medium truncate',
              isUnread ? 'text-gray-100' : 'text-gray-400',
            )}
          >
            {alert.title}
          </span>
          {alert.source && (
            <span className="text-[10px] font-mono text-gray-600 uppercase px-1 py-0.5 rounded bg-gray-800 border border-gray-700 flex-shrink-0">
              {alert.source}
            </span>
          )}
        </div>
        {alert.message && (
          <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{alert.message}</p>
        )}
        <span className="text-[10px] font-mono text-gray-600 mt-1 block">
          {timeAgo(alert.timestamp)}
        </span>
      </div>

      <button
        className="opacity-0 group-hover:opacity-100 text-gray-600 hover:text-gray-300 transition-all duration-150 text-sm px-1 flex-shrink-0"
        onClick={(e) => {
          e.stopPropagation();
          onDismiss?.(alert.id);
        }}
        aria-label="Dismiss alert"
      >
        &times;
      </button>
    </div>
  );
}
