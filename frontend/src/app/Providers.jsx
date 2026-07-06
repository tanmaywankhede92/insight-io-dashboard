import { ThemeProvider } from '@config/theme.jsx';
import { ErrorBoundary } from '@components/feedback/ErrorBoundary';
import { Suspense } from 'react';
import { LoadingSkeleton } from '@components/feedback/LoadingSkeleton';

export function Providers({ children }) {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <Suspense fallback={<LoadingSkeleton variant="fullscreen" />}>
          {children}
        </Suspense>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
