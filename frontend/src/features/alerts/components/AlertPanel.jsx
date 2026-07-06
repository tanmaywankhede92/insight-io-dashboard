import { DashboardPanel } from '@components/layout/DashboardPanel';
import { EmptyState } from '@components/feedback/EmptyState';
import { Badge } from '@components/ui';
import { useAlerts } from '../hooks/useAlerts';
import { AlertItem } from './AlertItem';
import { AlertFilters } from './AlertFilters';

export function AlertPanel() {
  const {
    filteredAlerts,
    unreadCount,
    alertFilter,
    setAlertFilter,
    dismissAlert,
    markRead,
    clearAll,
  } = useAlerts();

  return (
    <DashboardPanel
      title="Alerts"
      className="flex flex-col"
      actions={
        <div className="flex items-center gap-2">
          <Badge count={unreadCount} severity={unreadCount > 0 ? 'error' : 'neutral'} />
          {unreadCount > 0 && (
            <button
              onClick={clearAll}
              className="text-[11px] text-gray-500 hover:text-gray-300 transition-colors font-mono"
              aria-label="Clear all alerts"
            >
              clear
            </button>
          )}
        </div>
      }
    >
      <div className="flex flex-col h-full">
        <AlertFilters
          alerts={filteredAlerts}
          activeFilter={alertFilter}
          onFilterChange={setAlertFilter}
        />
        <div className="flex-1 overflow-y-auto min-h-0">
          {filteredAlerts.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <EmptyState message="No alerts" />
            </div>
          ) : (
            filteredAlerts.map((alert) => (
              <AlertItem
                key={alert.id}
                alert={alert}
                onDismiss={dismissAlert}
                onMarkRead={markRead}
              />
            ))
          )}
        </div>
      </div>
    </DashboardPanel>
  );
}
