export const colors = {
  background: '#FAF7F2',
  surface: '#FFFFFF',
  surfaceSecondary: '#EFECE6',
  primary: '#2C1E16',
  text: '#2C1E16',
  bodyText: '#4A3B32',
  secondaryText: '#6E5D52',
  tabInactive: '#7A6A5E',
  accent: '#C86D3B',
  // #C86D3B is 3.68:1 on white; accentStrong is 5.67:1 on white and 4.81:1 on surfaceSecondary.
  accentStrong: '#A34F25',
  onAccent: '#FFFFFF',
  border: '#E4DDD3',
  // The input border needs 3:1 against white to keep the control boundary visible.
  inputBorder: '#8A786C',
  danger: '#A33A2A',
  floatingSurface: 'rgba(255, 255, 255, 0.88)',
} as const;

export const fontFamilies = {
  headingSemiBold: 'Lora_600SemiBold',
  headingBold: 'Lora_700Bold',
  bodyRegular: 'PlusJakartaSans_400Regular',
  bodyMedium: 'PlusJakartaSans_500Medium',
  bodySemiBold: 'PlusJakartaSans_600SemiBold',
  bodyBold: 'PlusJakartaSans_700Bold',
} as const;

export const typography = {
  pageTitle: {
    fontFamily: fontFamilies.headingBold,
    fontSize: 26,
    lineHeight: 34,
  },
  detailTitle: {
    fontFamily: fontFamilies.headingBold,
    fontSize: 24,
    lineHeight: 32,
  },
  cardTitle: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: 18,
    lineHeight: 24,
  },
  sectionHeader: {
    fontFamily: fontFamilies.bodyBold,
    fontSize: 16,
    lineHeight: 22,
  },
  body: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: 14,
    lineHeight: 22,
  },
  caption: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
  },
  subtitle: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: 13,
    lineHeight: 18,
  },
  specValue: {
    fontFamily: fontFamilies.bodyBold,
    fontSize: 15,
    lineHeight: 20,
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;


