import { useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { MainContent } from './MainContent';
import { StatusBar } from './StatusBar';
import { useTelemetryGenerator } from '@hooks/useTelemetryGenerator';
import { useWebSocketConnection } from '@hooks/useWebSocketConnection';

export function DashboardShell() {
  useTelemetryGenerator();
  useWebSocketConnection();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen bg-gray-950 overflow-hidden">
      <Header
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
        mobileMenuOpen={mobileMenuOpen}
      />
      <div className="flex flex-1 min-h-0">
        <Sidebar
          mobileMenuOpen={mobileMenuOpen}
          onCloseMobileMenu={() => setMobileMenuOpen(false)}
        />
        <MainContent />
      </div>
      <StatusBar />
    </div>
  );
}
