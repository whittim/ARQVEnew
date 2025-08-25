export const theme = {
  colors: {
    background: '#FFFFFF',
    foreground: '#111111',
    surface: '#FFFFFF',
    muted: '#F5F5F5',
    border: '#EAEAEA',
    error: '#DC2626',
    grayText: '#6B6B6B',
  },
  spacing: {
    xs: 8,
    sm: 16,
    md: 24,
    lg: 32,
  },
  radius: 20,
  typography: {
    sectionHeader: {
      fontSize: 12,
      fontWeight: '600' as const,
      letterSpacing: 0.5,
      textTransform: 'uppercase' as const,
    },
  },
};