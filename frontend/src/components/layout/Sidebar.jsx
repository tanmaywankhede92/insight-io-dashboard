import { useStore } from '@store/index';
import { useMediaQuery } from '@hooks/useMediaQuery';
import { IconButton, Tooltip } from '@lib/mui';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkline } from './Sparkline';

function BatteryIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
      <rect x="1" y="6" width="18" height="12" rx="2" />
      <line x1="23" y1="10" x2="23" y2="14" />
      <line x1="7" y1="10" x2="7" y2="14" />
    </svg>
  );
}

function SpeedIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function TempIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
      <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
    </svg>
  );
}

function SignalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
      <path d="M1 20l3-3" /><path d="M6 17l4-4" /><path d="M11 12l5-5" /><path d="M17 7l3-3" />
    </svg>
  );
}

function ProgressBar({ value, max = 100, color, bg = 'bg-gray-800' }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={`w-full h-1.5 rounded-full ${bg} overflow-hidden`}>
      <div
        className="h-full rounded-full transition-all duration-500 ease-out"
        style={{ width: `${pct}%`, backgroundColor: color }}
      />
    </div>
  );
}

function TelemetryCard({ label, value, icon: Icon, chartData, progress, progressMax, progressColor }) {
  return (
    <div className="flex flex-col gap-2 p-3 bg-gray-850 border border-gray-800 rounded-md hover:border-gray-600 transition-colors duration-150">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-medium text-gray-400 uppercase tracking-wider">
          <Icon />
          <span>{label}</span>
        </div>
          <span className="font-mono text-sm font-semibold leading-tight text-gray-50">
          {value ?? '--'}
        </span>
      </div>
      {progress != null && (
        <ProgressBar value={progress} max={progressMax} color={progressColor} />
      )}
      {chartData && (
        <div className="h-8 -mx-1">
          <Sparkline data={chartData} color={progressColor || '#22d3ee'} height={32} />
        </div>
      )}
    </div>
  );
}

function getBatteryColor(level) {
  if (level == null) return '#6b7280';
  if (level <= 20) return '#ef4444';
  if (level <= 40) return '#f59e0b';
  return '#22d3ee';
}

function getTempColor(temp) {
  if (temp == null) return '#6b7280';
  if (temp >= 80) return '#ef4444';
  if (temp >= 60) return '#f59e0b';
  return '#22d3ee';
}

function getSignalColor(rssi) {
  if (rssi == null) return '#6b7280';
  if (rssi <= -80) return '#ef4444';
  if (rssi <= -60) return '#f59e0b';
  if (rssi <= -40) return '#10b981';
  return '#3b82f6';
}

export function Sidebar({ mobileMenuOpen, onCloseMobileMenu }) {
  const telemetry = useStore((s) => s.telemetry);
  const chartHistory = useStore((s) => s.chartHistory);
  const sidebarCollapsed = useStore((s) => s.layout.sidebarCollapsed);
  const toggleSidebar = useStore((s) => s.toggleSidebar);
  const isMobile = useMediaQuery('(max-width: 767px)');

  const chartData = {
    battery: chartHistory.battery.toArray().map((d) => d.value),
    speed: chartHistory.speed.toArray().map((d) => d.value),
    cpu: chartHistory.cpu.toArray().map((d) => d.value),
    signal: chartHistory.signal.toArray().map((d) => d.value),
  };

  const sidebarContent = (collapsed) => (
    <>
      <div className="flex items-center justify-between mb-2">
        {!collapsed && (
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Telemetry</span>
        )}
        {!isMobile && (
          <Tooltip title={collapsed ? 'Expand' : 'Collapse'}>
            <IconButton
              onClick={toggleSidebar}
              size="small"
              className="text-gray-500 hover:text-gray-300"
            >
              <span className="text-xs">{collapsed ? '▶' : '◀'}</span>
            </IconButton>
          </Tooltip>
        )}
        {isMobile && (
          <IconButton
            onClick={onCloseMobileMenu}
            size="small"
            className="text-gray-500 hover:text-gray-300"
          >
            <span className="text-xs">✕</span>
          </IconButton>
        )}
      </div>

      <AnimatePresence mode="wait">
        {collapsed ? (
          <motion.div key="collapsed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-4 mt-4">
            <Tooltip title={`Battery: ${telemetry.battery.level ?? '--'}%`}><span><BatteryIcon /></span></Tooltip>
            <Tooltip title={`Speed: ${telemetry.speed.value ?? '--'} m/s`}><span><SpeedIcon /></span></Tooltip>
            <Tooltip title={`Temp: ${telemetry.temperature.cpu ?? '--'}°C`}><span><TempIcon /></span></Tooltip>
            <Tooltip title={`Signal: ${telemetry.connectivity.wifi?.rssi ?? '--'} dBm`}><span><SignalIcon /></span></Tooltip>
          </motion.div>
        ) : (
          <motion.div key="expanded" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-3">
            <TelemetryCard
              label="Battery"
              value={telemetry.battery.level != null ? `${telemetry.battery.level}%` : null}
              icon={BatteryIcon}
              progress={telemetry.battery.level}
              progressMax={100}
              progressColor={getBatteryColor(telemetry.battery.level)}
              chartData={chartData.battery}
            />
            <TelemetryCard
              label="Speed"
              value={telemetry.speed.value != null ? `${telemetry.speed.value.toFixed(1)} m/s` : null}
              icon={SpeedIcon}
              chartData={chartData.speed}
              progressColor="#a78bfa"
            />
            <TelemetryCard
              label="CPU Temp"
              value={telemetry.temperature.cpu != null ? `${telemetry.temperature.cpu}°C` : null}
              icon={TempIcon}
              progress={telemetry.temperature.cpu}
              progressMax={100}
              progressColor={getTempColor(telemetry.temperature.cpu)}
              chartData={chartData.cpu}
            />
            <TelemetryCard
              label="Signal"
              value={telemetry.connectivity.wifi?.rssi != null ? `${telemetry.connectivity.wifi.rssi} dBm` : null}
              icon={SignalIcon}
              chartData={chartData.signal}
              progressColor={getSignalColor(telemetry.connectivity.wifi?.rssi)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );

  if (isMobile) {
    return (
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={onCloseMobileMenu}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="fixed left-0 top-0 bottom-0 w-[280px] bg-gray-850 border-r border-gray-800 z-50 flex flex-col gap-3 p-4 overflow-y-auto shadow-2xl"
            >
              {sidebarContent(false)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    );
  }

  const width = sidebarCollapsed ? 'w-16' : 'w-[280px]';
  return (
    <motion.aside
      layout
      className={`${width} bg-gray-850 border-r border-gray-800 flex flex-col gap-3 p-4 overflow-y-auto flex-shrink-0 transition-[width] duration-300`}
    >
      {sidebarContent(sidebarCollapsed)}
    </motion.aside>
  );
}
