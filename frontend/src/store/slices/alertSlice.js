import { MAX_ALERTS } from '@config/constants';

let alertCounter = 0;

export function createAlertSlice(set, get) {
  return {
    alerts: [],
    unreadCount: 0,
    alertFilter: 'all',

    addAlert: (alert) =>
      set((state) => {
        const newAlert = {
          id: `alert-${++alertCounter}`,
          timestamp: new Date().toISOString(),
          acknowledged: false,
          ...alert,
        };
        const updated = [newAlert, ...state.alerts].slice(0, MAX_ALERTS);
        return {
          alerts: updated,
          unreadCount: state.unreadCount + (alert.acknowledged ? 0 : 1),
        };
      }),

    dismissAlert: (id) =>
      set((state) => {
        const updated = state.alerts.filter((a) => a.id !== id);
        const dismissed = state.alerts.find((a) => a.id === id);
        return {
          alerts: updated,
          unreadCount: Math.max(
            0,
            state.unreadCount - (dismissed && !dismissed.acknowledged ? 1 : 0),
          ),
        };
      }),

    clearAll: () => set({ alerts: [], unreadCount: 0 }),

    markRead: (id) =>
      set((state) => ({
        alerts: state.alerts.map((a) =>
          a.id === id ? { ...a, acknowledged: true } : a,
        ),
        unreadCount: Math.max(0, state.unreadCount - 1),
      })),

    setAlertFilter: (filter) => set({ alertFilter: filter }),
  };
}
