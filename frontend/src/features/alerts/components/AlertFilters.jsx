import { classNames } from '@utils/classNames';
import { ALERT_SEVERITIES, SEVERITY_ORDER } from '@shared/constants/alertSeverities';

const filterTabs = [
  { id: 'all', label: 'All', color: '' },
  { id: 'critical', label: 'Critical', color: 'text-red-400' },
  { id: 'error', label: 'Error', color: 'text-orange-400' },
  { id: 'warning', label: 'Warning', color: 'text-amber-400' },
  { id: 'info', label: 'Info', color: 'text-blue-400' },
];

function countBySeverity(alerts, severity) {
  return alerts.filter((a) => a.severity === severity).length;
}

export function AlertFilters({ alerts, activeFilter, onFilterChange }) {
  return (
    <div className="flex gap-0.5 px-4 py-2 border-b border-gray-800 overflow-x-auto">
      {filterTabs.map((tab) => {
        const count =
          tab.id === 'all'
            ? alerts.length
            : countBySeverity(alerts, tab.id);
        const isActive = activeFilter === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onFilterChange(tab.id)}
            className={classNames(
              'flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-medium whitespace-nowrap transition-all duration-150',
              isActive
                ? 'bg-gray-800 text-gray-200'
                : 'text-gray-500 hover:text-gray-300 hover:bg-gray-800/50',
            )}
            aria-pressed={isActive}
          >
            <span className={classNames(tab.color)}>{tab.label}</span>
            <span className="font-mono text-[10px] text-gray-600">({count})</span>
          </button>
        );
      })}
    </div>
  );
}
