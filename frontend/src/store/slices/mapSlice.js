export function createMapSlice(set) {
  return {
    map: {
      isLoading: true,
      pointCount: 50000,
      pointSize: 0.06,
      autoRotate: true,
      colorMode: 'height',
      showGrid: true,
    },

    setMapLoading: (isLoading) =>
      set((s) => ({ map: { ...s.map, isLoading } })),

    setPointSize: (pointSize) =>
      set((s) => ({ map: { ...s.map, pointSize } })),

    toggleAutoRotate: () =>
      set((s) => ({ map: { ...s.map, autoRotate: !s.map.autoRotate } })),

    setColorMode: (colorMode) =>
      set((s) => ({ map: { ...s.map, colorMode } })),

    toggleGrid: () =>
      set((s) => ({ map: { ...s.map, showGrid: !s.map.showGrid } })),

    resetMapView: () =>
      set((s) => ({
        map: { ...s.map, autoRotate: true, pointSize: 0.06 },
      })),
  };
}
