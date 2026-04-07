import { Tabs } from 'expo-router';
import React from 'react';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.light.tint,
        headerShown: true,
        headerTitleAlign: 'center',
        animation: 'shift'
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,

        }}
      />
      <Tabs.Screen
        name='chat'
        options={{
          title: "Chat",
          tabBarIcon: ({ color }) => <IconSymbol name='message.fill' size={26} color={color} />,
        }}
      />
      <Tabs.Screen
        name='sell'
        options={{
          title: "Sell",
          tabBarIcon: ({ color }) => <IconSymbol name="plus.circle.fill" size={26} color={color} />,
        }}
      />
      <Tabs.Screen
        name='listings'
        options={{
          title: "Listing",
          tabBarIcon: ({ color }) => <IconSymbol name="list.bullet" size={26} color={color} />,
        }}
      />
      <Tabs.Screen
        name='setting'
        options={{
          title: "Setting",
          tabBarIcon: ({ color }) => <IconSymbol name="gearshape.fill" size={26} color={color} />,
        }}
      />
    </Tabs>
  );
}
