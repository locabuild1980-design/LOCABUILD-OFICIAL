export const colors = {
  primary: '#F96A05', // Laranja LocaBuild
  secondary: '#545454', // Cinza oficial (Botões secundários)
  accent: '#F96A05',
  background: '#100E37', // Azul Marinho Profundo
  surface: '#1A1845',
  text: '#FFFFFF',
  textSecondary: '#BCBCBC', // Cinza claro oficial (Slogans/Desc)
  textLight: '#666666',
  error: '#FF4444',
  success: '#22C55E',
  warning: '#F59E0B',
  border: '#2A2865',
  card: '#1A1845',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const typography = {
  h1: { fontSize: 32, fontWeight: '700', color: colors.text, fontFamily: 'Poppins-Bold' },
  h2: { fontSize: 24, fontWeight: '600', color: colors.text, fontFamily: 'Poppins-SemiBold' },
  h3: { fontSize: 20, fontWeight: '600', color: colors.text, fontFamily: 'Poppins-Medium' },
  body: { fontSize: 16, fontWeight: '400', color: colors.text, fontFamily: 'Poppins-Regular' },
  caption: { fontSize: 14, fontWeight: '400', color: colors.textSecondary, fontFamily: 'Poppins-Regular' },
};

export const theme = {
  colors,
  spacing,
  typography,
};

// Aliases para compatibilidade legada
export const COLORS = colors;
export const SIZES = {
  radius: 5, // Raios de borda oficiais LocaBuild
  padding: 20,
  ...spacing,
};
