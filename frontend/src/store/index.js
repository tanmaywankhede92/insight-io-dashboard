import { create } from 'zustand';
import { persist, devtools, subscribeWithSelector } from 'zustand/middleware';
import { batchUpdater } from './middleware/batchUpdater';
import { logger } from './middleware/logger';
import { persistConfig } from './middleware/persistConfig';
import { createTelemetrySlice } from './slices/telemetrySlice';
import { createAlertSlice } from './slices/alertSlice';
import { createChartSlice } from './slices/chartSlice';
import { createLayoutSlice } from './slices/layoutSlice';
import { createThemeSlice } from './slices/themeSlice';
import { createConnectionSlice } from './slices/connectionSlice';
import { createUiSlice } from './slices/uiSlice';
import { createCameraSlice } from './slices/cameraSlice';
import { createMapSlice } from './slices/mapSlice';

const baseState = (...args) => ({
  ...createTelemetrySlice(...args),
  ...createAlertSlice(...args),
  ...createChartSlice(...args),
  ...createLayoutSlice(...args),
  ...createThemeSlice(...args),
  ...createConnectionSlice(...args),
  ...createUiSlice(...args),
  ...createCameraSlice(...args),
  ...createMapSlice(...args),
});

const middleware = [
  ...(import.meta.env.DEV ? [devtools] : []),
  ...(import.meta.env.DEV ? [logger] : []),
  subscribeWithSelector,
  batchUpdater,
];

export const useStore = create(
  persist(
    middleware.reduceRight(
      (acc, mw) => mw(acc),
      baseState,
    ),
    persistConfig,
  ),
);
