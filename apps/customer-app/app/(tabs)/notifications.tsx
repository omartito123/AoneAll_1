import { Text, View } from 'react-native';

import { Screen } from '@/app/components/Screen';
import { TopBar } from '@/components/navigation/TopBar';
import { GlassCard } from '@/components/ui/GlassCard';

export default function NotificationsScreen() {
  return (
    <Screen>
      <TopBar title="Notifications" />
      <View className="gap-3">
        <GlassCard><Text className="text-white">Your ride arrives in 3 minutes.</Text></GlassCard>
        <GlassCard><Text className="text-white">Order #2048 is now preparing.</Text></GlassCard>
      </View>
    </Screen>
  );
}
