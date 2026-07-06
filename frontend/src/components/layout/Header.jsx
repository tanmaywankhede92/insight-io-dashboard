import { useStore } from '@store/index';
import { useMediaQuery } from '@hooks/useMediaQuery';
import { IconButton, Tooltip } from '@lib/mui';
import { useState, useEffect, useRef } from 'react';

function Clock() {
  const [time, setTime] = useState(() => new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));

  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return <span className="font-mono text-xs text-gray-400 min-w-[60px] text-right">{time}</span>;
}

function ThemeToggle() {
  const toggleTheme = useStore((s) => s.toggleTheme);
  const mode = useStore((s) => s.theme.mode);

  return (
    <Tooltip title={mode === 'dark' ? 'Switch to Light' : 'Switch to Dark'}>
      <IconButton onClick={toggleTheme} size="small" className="text-gray-400 hover:text-gray-200">
        <span className="text-sm">{mode === 'dark' ? '☀' : '☾'}</span>
      </IconButton>
    </Tooltip>
  );
}

function AlertBell() {
  const unreadCount = useStore((s) => s.unreadCount);
  const addToast = useStore((s) => s.addToast);
  const alerts = useStore((s) => s.alerts);
  const prevCount = useRef(unreadCount);

  useEffect(() => {
    if (unreadCount > prevCount.current && unreadCount > 0) {
      const latest = alerts[0];
      if (latest) {
        addToast({ severity: latest.severity, message: latest.title });
      }
    }
    prevCount.current = unreadCount;
  }, [unreadCount, alerts, addToast]);

  return (
    <Tooltip title={`${unreadCount} unread alerts`}>
      <IconButton size="small" className="relative text-gray-400 hover:text-gray-200">
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 2a6 6 0 0 0-6 6v3l-1 2h14l-1-2V8a6 6 0 0 0-6-6z" />
          <path d="M8 15a2 2 0 0 0 4 0" />
        </svg>
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 flex items-center justify-center bg-red-500 text-white text-[8px] font-bold rounded-full">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </IconButton>
    </Tooltip>
  );
}

function ConnectionDot() {
  const wsStatus = useStore((s) => s.connection.wsStatus);
  const isOnline = wsStatus === 'connected';
  const isReconnecting = wsStatus === 'reconnecting';

  const color = isOnline
    ? 'bg-emerald-500 shadow-sm shadow-emerald-500/30'
    : isReconnecting
      ? 'bg-amber-500'
      : 'bg-red-500';

  return (
    <Tooltip title={`Connection: ${wsStatus}`}>
      <span className={`w-2 h-2 rounded-full ${color} transition-colors duration-300`} />
    </Tooltip>
  );
}

export function Header({ onToggleMobileMenu, mobileMenuOpen }) {
  const connection = useStore((s) => s.connection);
  const isMobile = useMediaQuery('(max-width: 767px)');

  return (
    <header className="h-14 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-4 md:px-6 flex-shrink-0 z-50">
      <div className="flex items-center gap-4">
        {isMobile && (
          <button
            onClick={onToggleMobileMenu}
            className="text-gray-400 hover:text-gray-200 transition-colors p-1 -ml-1"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {mobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        )}
        <div className="flex items-center gap-3">
          <span className="text-base md:text-lg font-bold text-gray-50 tracking-tight">ERIC Robotics</span>
          {!isMobile && (
            <>
              <span className="text-sm text-gray-500">/</span>
              <span className="text-sm text-gray-300">Insight.IO</span>
            </>
          )}
        </div>
        <div className="hidden lg:flex items-center gap-2">
          <ConnectionDot />
          <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">{connection.rosStatus}</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <AlertBell />
        <ThemeToggle />
        <Clock />
      </div>
    </header>
  );
}
