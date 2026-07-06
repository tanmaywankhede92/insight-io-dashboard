import { classNames } from '@utils/classNames';

const severityStyles = {
  info: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  warning: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  error: 'bg-red-500/10 text-red-400 border-red-500/20',
  critical: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  neutral: 'bg-gray-800 text-gray-400 border-gray-700',
};

export function Badge({ count, severity = 'neutral', dot = false }) {
  if (dot) {
    return (
      <span
        className={classNames(
          'w-2 h-2 rounded-full inline-block',
          severityStyles[severity]?.split(' ')[0] || 'bg-gray-500',
        )}
        aria-hidden="true"
      />
    );
  }

  if (count == null || count === 0) return null;

  return (
    <span
      className={classNames(
        'inline-flex items-center justify-center min-w-[18px] h-[18px] px-1.5 text-[10px] font-bold font-mono rounded-full border',
        severityStyles[severity] || severityStyles.neutral,
      )}
      aria-label={`${count} unread`}
    >
      {count > 99 ? '99+' : count}
    </span>
  );
}
