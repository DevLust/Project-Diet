export const colors = {
  red: { dark: '#BF3B44', mid: '#F3BABD', light: '#F4E6E7' },
  green: { dark: '#639339', mid: '#CBE4B4', light: '#E5F0DB' },
  gray: {
    g1: '#1B1D1E',
    g2: '#333638',
    g3: '#5C6265',
    g4: '#B9BBBC',
    g5: '#DDDEDF',
    g6: '#EFF0F0',
    g7: '#FAFAFA',
  },
  white: '#FFFFFF',
} as const;

export const theme = {
  colors,
  fontFamily: {
    regular: 'NunitoSans_400Regular',
    bold: 'NunitoSans_700Bold',
  },
  fontSizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    xxl: 32,
  },
  radii: { sm: 6, md: 8, lg: 12, xl: 20, full: 9999 },
  lineHeightMult: 1.3,
};

export type AppTheme = typeof theme;
