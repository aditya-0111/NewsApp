export const Colors = {
  // Brand
  primary: '#1A1A2E',
  accent: '#E94560',
  accentLight: '#FF6B6B',

  // Surfaces
  background: '#F7F8FC',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  border: '#E8ECF0',
  divider: '#F0F2F5',

  // Text
  textPrimary: '#0F0F1A',
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',
  textOnDark: '#FFFFFF',

  // Semantic
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',

  // Overlay
  overlay: 'rgba(0,0,0,0.4)',
  shimmer: '#E5E7EB',
  shimmerHighlight: '#F9FAFB',
} as const;

export const Typography = {
  // Font sizes
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  xxl: 30,

  // Line heights
  lineHeightSm: 18,
  lineHeightBase: 22,
  lineHeightMd: 26,
  lineHeightLg: 30,

  // Weights
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const Radius = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 24,
  full: 999,
} as const;
