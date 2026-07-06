import { createTheme, ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { useEffect, useMemo } from 'react';
import { useStore } from '@store/index';

const darkTheme = createTheme({
  breakpoints: {
    values: { xs: 0, sm: 640, md: 768, lg: 1024, xl: 1280, xxl: 1536 },
  },
  palette: {
    mode: 'dark',
    primary: {
      main: '#6366f1',
      light: '#818cf8',
      dark: '#4f46e5',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#22d3ee',
      light: '#67e8f9',
      dark: '#0891b2',
      contrastText: '#020617',
    },
    error: {
      main: '#ef4444',
      light: '#f87171',
      dark: '#dc2626',
    },
    warning: {
      main: '#f59e0b',
      light: '#fbbf24',
      dark: '#d97706',
    },
    info: {
      main: '#3b82f6',
      light: '#60a5fa',
      dark: '#2563eb',
    },
    success: {
      main: '#10b981',
      light: '#34d399',
      dark: '#059669',
    },
    background: {
      default: '#020617',
      paper: '#0f172a',
    },
    text: {
      primary: '#f8fafc',
      secondary: '#cbd5e1',
      disabled: '#475569',
    },
    divider: '#1e293b',
    action: {
      active: '#94a3b8',
      hover: 'rgba(255, 255, 255, 0.05)',
      selected: 'rgba(99, 102, 241, 0.15)',
      disabled: '#475569',
      disabledBackground: '#1e293b',
      focus: 'rgba(34, 211, 238, 0.12)',
    },
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontFamilyMonospace: "'JetBrains Mono', 'SF Mono', 'Fira Code', monospace",
    h1: { fontWeight: 700, fontSize: '1.5rem', lineHeight: 1.15 },
    h2: { fontWeight: 600, fontSize: '1.125rem', lineHeight: 1.15 },
    h3: { fontWeight: 600, fontSize: '1rem', lineHeight: 1.15 },
    body1: { fontSize: '0.875rem', lineHeight: 1.5 },
    body2: { fontSize: '0.75rem', lineHeight: 1.5 },
    caption: { fontSize: '0.75rem', lineHeight: 1.25, color: '#64748b' },
    button: { fontWeight: 500, fontSize: '0.875rem', textTransform: 'none' },
    overline: {
      fontSize: '0.75rem',
      fontWeight: 500,
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
    },
  },
  shape: { borderRadius: 6 },
  spacing: 4,
  components: {
    MuiButtonBase: {
      defaultProps: { disableRipple: true },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          minHeight: 36,
          padding: '8px 16px',
          borderRadius: 6,
          fontWeight: 500,
          '&:focus-visible': {
            outline: 'none',
            boxShadow: '0 0 0 2px #020617, 0 0 0 4px #22d3ee',
          },
        },
        sizeSmall: { minHeight: 28, padding: '4px 12px', fontSize: '0.75rem' },
        sizeLarge: { minHeight: 44, padding: '12px 24px', fontSize: '1rem' },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          padding: 8,
          '&:focus-visible': {
            outline: 'none',
            boxShadow: '0 0 0 2px #020617, 0 0 0 4px #22d3ee',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: '#334155',
          borderRadius: 6,
          padding: '4px 8px',
          fontSize: '0.75rem',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 9999,
          fontWeight: 500,
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: '#1e293b' },
      },
    },
  },
});

const lightTheme = createTheme({
  ...darkTheme,
  palette: {
    ...darkTheme.palette,
    mode: 'light',
    primary: {
      main: '#4f46e5',
      light: '#818cf8',
      dark: '#4338ca',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f0f4f8',
      paper: '#ffffff',
    },
    text: {
      primary: '#0f172a',
      secondary: '#475569',
      disabled: '#94a3b8',
    },
    divider: '#e2e8f0',
    action: {
      ...darkTheme.palette.action,
      active: '#64748b',
      hover: 'rgba(0, 0, 0, 0.04)',
      disabledBackground: '#f1f5f9',
      disabled: '#cbd5e1',
      focus: 'rgba(37, 99, 235, 0.12)',
    },
    secondary: {
      main: '#0891b2',
      light: '#22d3ee',
      dark: '#065f73',
      contrastText: '#ffffff',
    },
  },
  components: {
    ...darkTheme.components,
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: '#e2e8f0' },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: '#475569',
        },
      },
    },
  },
});

export function ThemeProvider({ children }) {
  const mode = useStore((s) => s.theme.mode);
  const theme = useMemo(() => (mode === 'dark' ? darkTheme : lightTheme), [mode]);

  useEffect(() => {
    const root = document.documentElement;
    if (mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [mode]);

  return (
    <MuiThemeProvider theme={theme}>
      {children}
    </MuiThemeProvider>
  );
}
