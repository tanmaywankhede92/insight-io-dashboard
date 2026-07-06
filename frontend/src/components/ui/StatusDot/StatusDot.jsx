import { classNames } from '@utils/classNames';

const dotColors = {
  green: 'bg-emerald-500 shadow-sm shadow-emerald-500/30',
  yellow: 'bg-amber-500',
  red: 'bg-red-500 shadow-sm shadow-red-500/30',
  purple: 'bg-purple-500 shadow-sm shadow-purple-500/30',
  blue: 'bg-blue-500 shadow-sm shadow-blue-500/30',
  gray: 'bg-gray-500',
};

export function StatusDot({ color = 'gray', pulse = false, label }) {
  return (
    <span
      className={classNames(
        'w-2 h-2 rounded-full inline-block',
        dotColors[color] || dotColors.gray,
        pulse && 'animate-pulse-slow',
      )}
      role="status"
      aria-label={label || `Status: ${color}`}
    />
  );
}
