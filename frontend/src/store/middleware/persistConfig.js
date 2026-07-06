import { createJSONStorage } from 'zustand/middleware';

export const persistConfig = {
  key: 'insight-io-store',
  version: 1,
  storage: createJSONStorage(() => localStorage),
  partialize: (state) => ({
    theme: { mode: state.theme?.mode },
    layout: state.layout,
  }),
};
