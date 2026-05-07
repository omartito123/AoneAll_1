import { Text, View } from 'react-native';

import { Screen } from '@/app/components/Screen';
import { TopBar } from '@/components/navigation/TopBar';
import { GlassCard } from '@/components/ui/GlassCard';
import { properties } from '@/constants/mockData';

export default function AccommodationScreen() {
  return (
    <Screen>
      <TopBar title="Accommodation" />
      <View className="gap-3">
        <GlassCard><Text className="text-white">Hotels & Student Housing</Text></GlassCard>
        {properties.map((p) => <GlassCard key={p.id}><Text className="text-white">{p.name} • {p.price}</Text></GlassCard>)}
        <GlassCard><Text className="text-white">Booking Preview: dates, guest count, total pricing.</Text></GlassCard>
      </View>
    </Screen>
  );
}
