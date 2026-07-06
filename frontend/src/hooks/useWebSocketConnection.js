import { useEffect } from 'react';
import { useStore } from '@store/index';
import { wsService } from '@services/websocketService';
import { WS_MESSAGE_TYPES } from '@shared/constants/wsMessageTypes';
import { MOCK_ENABLED } from '@config/constants';

export function useWebSocketConnection() {
  const setWsStatus = useStore((s) => s.setWsStatus);
  const setRosStatus = useStore((s) => s.setRosStatus);
  const updateTelemetry = useStore((s) => s.updateTelemetry);
  const appendChartData = useStore((s) => s.appendChartData);
  const addAlert = useStore((s) => s.addAlert);

  useEffect(() => {
    if (MOCK_ENABLED) {
      setWsStatus('connected');
      setRosStatus('active');
      return;
    }

    const onStatus = (status) => {
      setWsStatus(status);
      if (status === 'connected') {
        setRosStatus('active');
      } else if (status === 'disconnected' || status === 'reconnecting') {
        setRosStatus('disconnected');
      }
    };

    wsService.connect(onStatus);

    const unsubTelemetry = wsService.subscribe(WS_MESSAGE_TYPES.TELEMETRY, (data) => {
      updateTelemetry(data);
      if (data.timestamp) {
        const now = Date.now();
        appendChartData('cpu', { time: now, value: data.temperature?.cpu ?? Math.round(20 + Math.random() * 60) });
        appendChartData('memory', { time: now, value: Math.round(40 + Math.random() * 40) });
        appendChartData('signal', { time: now, value: data.connectivity?.wifi?.rssi ?? -50 });
        appendChartData('battery', { time: now, value: data.battery?.level ?? 50 });
        appendChartData('speed', { time: now, value: Math.round((data.speed?.value ?? 1) * 10) });
      }
    });

    const unsubAlert = wsService.subscribe(WS_MESSAGE_TYPES.ALERT, (data) => {
      addAlert(data);
    });

    return () => {
      unsubTelemetry();
      unsubAlert();
      wsService.disconnect();
    };
  }, [updateTelemetry, appendChartData, addAlert, setWsStatus, setRosStatus]);
}
