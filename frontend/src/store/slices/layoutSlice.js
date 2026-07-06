const defaultLayout = {
  sidebarCollapsed: false,
  panels: [
    { id: 'camera', x: 0, y: 0, w: 6, h: 4, visible: true },
    { id: 'map', x: 6, y: 0, w: 6, h: 4, visible: true },
    { id: 'alerts', x: 0, y: 4, w: 4, h: 3, visible: true },
    { id: 'charts', x: 4, y: 4, w: 8, h: 3, visible: true },
  ],
};

export function createLayoutSlice(set) {
  return {
    layout: defaultLayout,

    toggleSidebar: () =>
      set((state) => ({
        layout: {
          ...state.layout,
          sidebarCollapsed: !state.layout.sidebarCollapsed,
        },
      })),

    setSidebarCollapsed: (collapsed) =>
      set((state) => ({
        layout: { ...state.layout, sidebarCollapsed: collapsed },
      })),

    updatePanelLayout: (panelId, changes) =>
      set((state) => ({
        layout: {
          ...state.layout,
          panels: state.layout.panels.map((p) =>
            p.id === panelId ? { ...p, ...changes } : p,
          ),
        },
      })),

    resetLayout: () => set({ layout: defaultLayout }),
  };
}
