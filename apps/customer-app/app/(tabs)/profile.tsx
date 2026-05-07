import { Text, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/app/components/Screen';
import { TopBar } from '@/components/navigation/TopBar';
import { GradientButton } from '@/components/ui/GradientButton';
import { GlassCard } from '@/components/ui/GlassCard';
import { useAuthStore } from '@/store/authStore';

export default function ProfileScreen() {
  const logout = useAuthStore((s) => s.logout);

  return (
    <Screen>
      <TopBar title="Profile" />
      <View className="gap-3">
        <GlassCard><Text className="text-white">Omar Muslim</Text><Text className="text-zinc-400">hello@aoneall.city</Text></GlassCard>
        <GradientButton title="Open Settings" variant="secondary" onPress={() => router.push('/(tabs)/settings')} />
        <GradientButton
          title="Logout"
          variant="secondary"
          onPress={async () => {
            await logout();
            router.replace('/(auth)/login');
          }}
        />
      </View>
    </Screen>
  );
}
