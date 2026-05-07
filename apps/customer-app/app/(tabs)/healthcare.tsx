import { Text, View } from 'react-native';

import { Screen } from '@/app/components/Screen';
import { TopBar } from '@/components/navigation/TopBar';
import { AICard } from '@/components/ui/AICard';
import { GlassCard } from '@/components/ui/GlassCard';

export default function HealthcareScreen() {
  return (
    <Screen>
      <TopBar title="Smart Healthcare" />
      <View className="gap-3">
        <AICard title="AI Health Assistant" subtitle="Describe symptoms to get triage guidance." />
        <GlassCard><Text className="text-white">Doctors List: cardiology, pediatrics, dermatology.</Text></GlassCard>
        <GlassCard><Text className="text-white">Nearby Hospitals: 24/7 emergency map list.</Text></GlassCard>
        <GlassCard><Text className="text-white">Appointment Booking UI: choose doctor and timeslot.</Text></GlassCard>
      </View>
    </Screen>
  );
}
