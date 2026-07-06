export function createTelemetrySlice(set) {
  return {
    telemetry: {
      battery: { level: 85, isCharging: false, voltage: 24.5 },
      speed: { value: 0, unit: 'm/s', direction: 'idle' },
      temperature: { cpu: 45, gpu: 40, battery: 32 },
      connectivity: { wifi: { rssi: -55, ssid: 'ERIC-NET' }, cellular: null },
      lastUpdated: new Date().toISOString(),
    },
    updateTelemetry: (data) =>
      set((state) => ({
        telemetry: {
          ...state.telemetry,
          ...data,
          lastUpdated: new Date().toISOString(),
        },
      })),
  };
}
