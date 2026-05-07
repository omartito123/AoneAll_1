import { Text, View } from 'react-native';

import { Screen } from '@/app/components/Screen';
import { TopBar } from '@/components/navigation/TopBar';
import { GlassCard } from '@/components/ui/GlassCard';

export default function TransportationScreen() {
  return (
    <Screen>
      <TopBar title="Transportation" />
      <View className="gap-3">
        <GlassCard><Text className="text-white">Ride Booking UI: Pickup, destination, vehicle type.</Text></GlassCard>
        <GlassCard><Text className="text-white">Map Preview: Live route with hotspot overlays.</Text></GlassCard>
        <GlassCard><Text className="text-white">Driver Cards: Ratings, ETA, vehicle details.</Text></GlassCard>
        <GlassCard><Text className="text-white">Tracking Interface: Real-time progress + contact action.</Text></GlassCard>
      </View>
    </Screen>
  );
}
