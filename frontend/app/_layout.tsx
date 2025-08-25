import { Tabs } from 'expo-router';
import { theme } from '../src/theme';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.foreground,
        tabBarInactiveTintColor: theme.colors.grayText,
        tabBarStyle: {
          backgroundColor: theme.colors.background,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
        },
      }}
    >
      <Tabs.Screen
        name="closet"
        options={{
          title: 'Closet',
        }}
      />
      <Tabs.Screen
        name="lookbook"
        options={{
          title: 'Lookbook',
        }}
      />
      <Tabs.Screen
        name="fit"
        options={{
          title: 'Fit',
        }}
      />
      <Tabs.Screen
        name="voyage"
        options={{
          title: 'Voyage',
        }}
      />
      <Tabs.Screen
        name="pack"
        options={{
          title: 'Pack',
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          href: null, // Hide from tabs
        }}
      />
    </Tabs>
  );
}