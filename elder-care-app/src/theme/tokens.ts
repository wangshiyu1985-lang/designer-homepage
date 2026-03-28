export const Colors = {
  brand: '#2666FF',
  brandSecondary: '#4080FF',
  brandBtnDisabled: '#2666FF80',

  text: '#181818',
  textSecondary: '#666666',
  textLight: '#999999',
  textDisabled: '#CCCCCC',
  textWhite: '#FFFFFF',
  textBrand: '#2666FF',

  bgMain: '#F2F2F2',
  bgCard: '#FFFFFF',
  bgGrey: '#F2F2F2',
  bgMetric: '#F9F9F9',

  line: '#EDEDED',

  success: '#00B578',
  successBg: '#E1F6EF',
  danger: '#FA5151',
  dangerBg: '#FFECE8',
  warning: '#FF9000',
  warningBg: '#FFF7E8',
  blue: '#3DA4FF',
  blueBg: '#E8F4FF',
  purple: '#9578FF',

  mask60: '#00000099',
  overlay: '#00000066',
} as const;

export const FontSize = {
  extra: 32,
  super: 28,
  large: 24,
  mid: 22,
  h1: 20,
  h2: 18,
  h3: 17,
  h4: 16,
  h5: 14,
  h6: 13,
  h7: 12,
  h8: 10,
} as const;

export const FontWeight = {
  light: '200' as const,
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const Radius = {
  xs: 2,
  sm: 4,
  md: 6,
  component: 8,
  card: 12,
  cardLg: 16,
  modal: 20,
  page: 24,
  pill: 999,
} as const;

export const Spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
} as const;

export const Shadow = {
  card: {
    shadowColor: '#1A1918',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 2,
  },
} as const;
