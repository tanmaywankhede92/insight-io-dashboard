import { MOCK_ENABLED } from '@config/constants';

export function createConnectionSlice(set) {
  return {
    connection: {
      wsStatus: MOCK_ENABLED ? 'connected' : 'disconnected',
      rosStatus: MOCK_ENABLED ? 'active' : 'disconnected',
      lastPing: null,
      reconnectAttempts: 0,
    },

    setWsStatus: (status) =>
      set((state) => ({
        connection: { ...state.connection, wsStatus: status },
      })),

    setRosStatus: (status) =>
      set((state) => ({
        connection: { ...state.connection, rosStatus: status },
      })),

    setLastPing: (timestamp) =>
      set((state) => ({
        connection: { ...state.connection, lastPing: timestamp },
      })),

    incrementReconnect: () =>
      set((state) => ({
        connection: {
          ...state.connection,
          reconnectAttempts: state.connection.reconnectAttempts + 1,
        },
      })),

    resetReconnect: () =>
      set((state) => ({
        connection: { ...state.connection, reconnectAttempts: 0 },
      })),
  };
}
