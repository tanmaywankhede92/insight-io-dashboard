import { RingBuffer } from '@utils/ringBuffer';
import { CHART_HISTORY_LENGTH } from '@config/constants';

const makeBuffer = () => new RingBuffer(CHART_HISTORY_LENGTH);

export function createChartSlice(set, get) {
  return {
    chartHistory: {
      cpu: makeBuffer(),
      memory: makeBuffer(),
      signal: makeBuffer(),
      battery: makeBuffer(),
      speed: makeBuffer(),
    },

    appendChartData: (type, data) =>
      set((state) => {
        const buffer = state.chartHistory[type];
        if (!buffer) return state;
        const items = buffer.toArray();
        const next = new RingBuffer(buffer.capacity);
        items.forEach((item) => next.push(item));
        next.push(data);
        return {
          chartHistory: {
            ...state.chartHistory,
            [type]: next,
          },
        };
      }),

    appendChartBatch: (data) =>
      set((state) => {
        const updated = { ...state.chartHistory };
        Object.entries(data).forEach(([key, value]) => {
          if (updated[key]) {
            const buf = updated[key];
            const items = buf.toArray();
            const next = new RingBuffer(buf.capacity);
            items.forEach((item) => next.push(item));
            next.push(value);
            updated[key] = next;
          }
        });
        return { chartHistory: updated };
      }),

    clearChartHistory: () =>
      set({
        chartHistory: {
          cpu: makeBuffer(),
          memory: makeBuffer(),
          signal: makeBuffer(),
          battery: makeBuffer(),
          speed: makeBuffer(),
        },
      }),
  };
}
