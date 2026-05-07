import { Text, View } from 'react-native';

import { Screen } from '@/app/components/Screen';
import { TopBar } from '@/components/navigation/TopBar';
import { GlassCard } from '@/components/ui/GlassCard';

export default function SettingsScreen() {
  return (
    <Screen>
      <TopBar title="Settings" />
      <View className="gap-3">
        <GlassCard><Text className="text-white">Appearance: Dark futuristic mode enabled.</Text></GlassCard>
        <GlassCard><Text className="text-white">Notifications: Transportation + food alerts active.</Text></GlassCard>
        <GlassCard><Text className="text-white">Privacy: Biometric unlock + secure token storage.</Text></GlassCard>
      </View>
    </Screen>
  );
}
