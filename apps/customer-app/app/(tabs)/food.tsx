import { Text, View } from 'react-native';

import { Screen } from '@/app/components/Screen';
import { TopBar } from '@/components/navigation/TopBar';
import { GlassCard } from '@/components/ui/GlassCard';
import { restaurants } from '@/constants/mockData';

export default function FoodScreen() {
  return (
    <Screen>
      <TopBar title="Food Delivery" />
      <View className="gap-3">
        <GlassCard><Text className="text-white">Food Categories: Burgers, healthy, seafood, local.</Text></GlassCard>
        {restaurants.map((r) => (
          <GlassCard key={r.id}><Text className="text-white">{r.name} • {r.eta} • ⭐ {r.rating}</Text></GlassCard>
        ))}
        <GlassCard><Text className="text-white">Product Cards + Cart UI ready for API hookup.</Text></GlassCard>
      </View>
    </Screen>
  );
}
