import { Providers } from './Providers';
import { DashboardShell } from '@components/layout';

export function App() {
  return (
    <Providers>
      <DashboardShell />
    </Providers>
  );
}
