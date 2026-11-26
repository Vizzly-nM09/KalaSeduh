import { Tabs } from 'expo-router';
import { BookOpen, Coffee } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fontFamilies, spacing } from '@/constants/theme';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const { isLandscapePhone } = useResponsiveLayout();
  const bottomInset = Math.max(insets.bottom, spacing.sm);
  const baseBarHeight = isLandscapePhone ? 52 : 64;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accentStrong,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: baseBarHeight + bottomInset,
          paddingTop: spacing.xs,
          paddingBottom: bottomInset,
        },
        tabBarItemStyle: {
          justifyContent: 'center',
        },
        tabBarLabelStyle: {
          fontFamily: fontFamilies.bodySemiBold,
          fontSize: 12,
          lineHeight: 16,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Racikan',
          tabBarIcon: ({ color }) => (
            <Coffee color={color} size={22} strokeWidth={1.9} />
          ),
        }}
      />
      <Tabs.Screen
        name="glossary"
        options={{
          title: 'Kamus',
          tabBarIcon: ({ color }) => (
            <BookOpen color={color} size={22} strokeWidth={1.9} />
          ),
        }}
      />
    </Tabs>
  );
}
