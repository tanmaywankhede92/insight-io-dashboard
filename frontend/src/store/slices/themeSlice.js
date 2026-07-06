export function createThemeSlice(set) {
  return {
    theme: {
      mode: 'dark',
    },

    toggleTheme: () =>
      set((state) => ({
        theme: {
          mode: state.theme.mode === 'dark' ? 'light' : 'dark',
        },
      })),

    setTheme: (mode) =>
      set({ theme: { mode } }),
  };
}
