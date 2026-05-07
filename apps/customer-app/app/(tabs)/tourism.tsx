import { Text, View } from 'react-native';

import { Screen } from '@/app/components/Screen';
import { TopBar } from '@/components/navigation/TopBar';
import { AICard } from '@/components/ui/AICard';
import { GlassCard } from '@/components/ui/GlassCard';

export default function TourismScreen() {
  return (
    <Screen>
      <TopBar title="Tourism & Explore" />
      <View className="gap-3">
        <GlassCard><Text className="text-white">Events: Concerts, startup meetups, beach cinema.</Text></GlassCard>
        <GlassCard><Text className="text-white">Attractions: Marina, museum district, city walk.</Text></GlassCard>
        <AICard title="AI Recommendation" subtitle="Sunset route: Marina -> Boardwalk -> Jazz Dome." />
      </View>
    </Screen>
  );
}
