import { useWindowDimensions } from 'react-native';

import { spacing } from '@/constants/theme';

export interface ResponsiveLayout {
  width: number;
  height: number;
  isCompactPhone: boolean;
  isTabletOrMedium: boolean;
  isDesktop: boolean;
  isLandscapePhone: boolean;
  columns: 1 | 2 | 3;
  horizontalPadding: number;
  maxContentWidth: number;
  cardWidth: number | undefined;
  heroHeight: number;
  pageTitleSize: number;
  pageTitleLineHeight: number;
}

export function useResponsiveLayout(): ResponsiveLayout {
  const { width, height } = useWindowDimensions();

  const isCompactPhone = width < 360;
  const isTabletOrMedium = width >= 640 && width < 1024;
  const isDesktop = width >= 1024;
  const isLandscapePhone = width > height && width < 768;

  const columns: 1 | 2 | 3 = width >= 1080 ? 3 : width >= 640 ? 2 : 1;
  const horizontalPadding = isCompactPhone
    ? spacing.lg
    : isDesktop
      ? spacing.xxxl
      : spacing.xl;

  const maxContentWidth = isDesktop ? 1120 : isTabletOrMedium ? 920 : 720;
  const innerContainerWidth = Math.min(width, maxContentWidth) - horizontalPadding * 2;
  const cardWidth =
    columns > 1
      ? Math.floor((innerContainerWidth - spacing.md * (columns - 1)) / columns)
      : undefined;

  const heroHeight = isDesktop ? 320 : isTabletOrMedium ? 300 : isCompactPhone ? 220 : 260;
  const pageTitleSize = isCompactPhone ? 24 : 26;
  const pageTitleLineHeight = isCompactPhone ? 30 : 34;

  return {
    width,
    height,
    isCompactPhone,
    isTabletOrMedium,
    isDesktop,
    isLandscapePhone,
    columns,
    horizontalPadding,
    maxContentWidth,
    cardWidth,
    heroHeight,
    pageTitleSize,
    pageTitleLineHeight,
  };
}

