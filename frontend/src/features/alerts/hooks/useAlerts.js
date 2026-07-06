import { useCallback, useEffect } from 'react';
import { useStore } from '@store/index';
import { ALERT_AUTO_DISMISS_MS } from '@config/constants';

const ALERT_TEMPLATES = [
  { severity: 'info', title: 'System check passed', message: 'All subsystems nominal', source: 'system', code: 'SYS_OK' },
  { severity: 'info', title: 'GPS lock acquired', message: '12 satellites, HDOP 0.8', source: 'gps', code: 'GPS_LOCK' },
  { severity: 'warning', title: 'Battery temperature elevated', message: 'Battery cell #3 at 47°C', source: 'bms', code: 'BATT_TEMP' },
  { severity: 'warning', title: 'WiFi signal weak', message: 'RSSI -72 dBm on ERIC-NET', source: 'comm', code: 'WIFI_WEAK' },
  { severity: 'warning', title: 'Camera occlusion detected', message: 'Front camera partially blocked', source: 'vision', code: 'CAM_OCCL' },
  { severity: 'error', title: 'Motor encoder fault', message: 'Left front encoder reading out of range', source: 'drive', code: 'MTR_ENC' },
  { severity: 'error', title: 'IMU drift exceeded threshold', message: 'Yaw drift 3.2°/min, recalibration recommended', source: 'imu', code: 'IMU_DRIFT' },
  { severity: 'error', title: 'LIDAR scan timeout', message: 'No data from LIDAR for 2.5s', source: 'lidar', code: 'LIDAR_TO' },
  { severity: 'critical', title: 'Emergency stop triggered', message: 'E-stop engaged by operator', source: 'safety', code: 'ESTOP' },
  { severity: 'critical', title: 'Battery critical voltage', message: 'Main battery at 18.2V, shutting down non-critical systems', source: 'bms', code: 'BATT_CRIT' },
  { severity: 'critical', title: 'Collision imminent', message: 'Object detected at 0.3m, emergency brake applied', source: 'safety', code: 'COLL_IMM' },
];

let alertCounter = 0;

function generateMockAlert() {
  const template = ALERT_TEMPLATES[Math.floor(Math.random() * ALERT_TEMPLATES.length)];
  return {
    id: `alert-${++alertCounter}`,
    timestamp: new Date().toISOString(),
    acknowledged: false,
    ...template,
  };
}

export function useAlerts() {
  const alerts = useStore((s) => s.alerts);
  const unreadCount = useStore((s) => s.unreadCount);
  const alertFilter = useStore((s) => s.alertFilter);
  const addAlert = useStore((s) => s.addAlert);
  const dismissAlert = useStore((s) => s.dismissAlert);
  const markRead = useStore((s) => s.markRead);
  const clearAll = useStore((s) => s.clearAll);
  const setAlertFilter = useStore((s) => s.setAlertFilter);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.35) {
        const alert = generateMockAlert();
        addAlert(alert);

        const dismissMs = ALERT_AUTO_DISMISS_MS[alert.severity];
        if (dismissMs != null) {
          setTimeout(() => dismissAlert(alert.id), dismissMs);
        }
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [addAlert, dismissAlert]);

  const filteredAlerts =
    alertFilter === 'all'
      ? alerts
      : alerts.filter((a) => a.severity === alertFilter);

  return {
    alerts,
    filteredAlerts,
    unreadCount,
    alertFilter,
    setAlertFilter,
    dismissAlert,
    markRead,
    clearAll,
  };
}
