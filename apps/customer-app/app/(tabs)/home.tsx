import { View, Text } from 'react-native';
import { Car, Utensils, Bed, HeartPulse, MapPinned, Wrench, Building, Sparkles } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Screen } from '@/app/components/Screen';
import { TopBar } from '@/components/navigation/TopBar';
import { AICard } from '@/components/ui/AICard';
import { ServiceTile } from '@/components/ui/ServiceTile';
import { HomeSection } from '@/features/home/HomeSection';

const serviceIcons = [
  { title: 'Transport', Icon: Car },
  { title: 'Food', Icon: Utensils },
  { title: 'Stay', Icon: Bed },
  { title: 'Health', Icon: HeartPulse },
  { title: 'Explore', Icon: MapPinned },
  { title: 'Car Care', Icon: Wrench },
  { title: 'Services', Icon: Building },
  { title: 'AI', Icon: Sparkles },
];

export default function HomeScreen() {
  return (
    <Screen>
      <TopBar title="Good evening, Omar" />
      <AICard title="AI Concierge" subtitle="Traffic is light. Perfect time for a Marina trip." />

      <Text className="mb-3 mt-6 text-lg font-semibold text-white">Smart Services</Text>
      <View className="flex-row flex-wrap gap-3">
        {serviceIcons.map((item, idx) => (
          <Animated.View key={item.title} entering={FadeInDown.delay(idx * 40)} className="w-[47%]">
            <ServiceTile {...item} />
          </Animated.View>
        ))}
      </View>

      <View className="mt-6 gap-3">
        <HomeSection title="Transportation" subtitle="3 drivers nearby, avg ETA 4 min" />
        <HomeSection title="Food Ordering" subtitle="Top pick: Nile Bites is 18 min away" />
        <HomeSection title="Accommodation" subtitle="Luxury and student stays with instant booking" />
        <HomeSection title="Smart Recommendations" subtitle="Event tonight: Alamein waterfront jazz @ 9 PM" />
        <HomeSection title="Nearby Services" subtitle="Hospital, pharmacy, and car wash within 1.2 km" />
        <HomeSection title="Live City Status" subtitle="Air quality good • Transit optimal • Energy stable" />
      </View>
    </Screen>
  );
}
