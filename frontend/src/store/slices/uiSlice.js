export function createUiSlice(set) {
  return {
    ui: {
      fullscreenPanel: null,
      toasts: [],
    },

    setFullscreen: (panelId) =>
      set((state) => ({
        ui: { ...state.ui, fullscreenPanel: panelId },
      })),

    exitFullscreen: () =>
      set((state) => ({
        ui: { ...state.ui, fullscreenPanel: null },
      })),

    addToast: (toast) =>
      set((state) => {
        const newToast = {
          id: `toast-${Date.now()}`,
          severity: 'info',
          ...toast,
        };
        return {
          ui: {
            ...state.ui,
            toasts: [...state.ui.toasts, newToast],
          },
        };
      }),

    removeToast: (id) =>
      set((state) => ({
        ui: {
          ...state.ui,
          toasts: state.ui.toasts.filter((t) => t.id !== id),
        },
      })),
  };
}
