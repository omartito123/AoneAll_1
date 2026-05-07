import { Tabs } from 'expo-router';
import { House, Car, Utensils, Bell, UserRound } from 'lucide-react-native';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#111111',
          borderTopColor: '#1f1f1f',
          height: 70,
          paddingTop: 6,
        },
        tabBarActiveTintColor: '#22D3EE',
        tabBarInactiveTintColor: '#737373',
      }}
    >
      <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: ({ color, size }) => <House color={color} size={size} /> }} />
      <Tabs.Screen name="transportation" options={{ title: 'Transport', tabBarIcon: ({ color, size }) => <Car color={color} size={size} /> }} />
      <Tabs.Screen name="food" options={{ title: 'Food', tabBarIcon: ({ color, size }) => <Utensils color={color} size={size} /> }} />
      <Tabs.Screen name="notifications" options={{ title: 'Alerts', tabBarIcon: ({ color, size }) => <Bell color={color} size={size} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color, size }) => <UserRound color={color} size={size} /> }} />
      <Tabs.Screen name="accommodation" options={{ href: null }} />
      <Tabs.Screen name="healthcare" options={{ href: null }} />
      <Tabs.Screen name="tourism" options={{ href: null }} />
      <Tabs.Screen name="settings" options={{ href: null }} />
    </Tabs>
  );
}
