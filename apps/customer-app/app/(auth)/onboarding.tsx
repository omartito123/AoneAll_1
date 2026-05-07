import { View, Text, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Sparkles, Car, UtensilsCrossed, Building2 } from 'lucide-react-native';

import { GradientButton } from '@/components/ui/GradientButton';
import { GlassCard } from '@/components/ui/GlassCard';

const items = [
  { icon: Sparkles, title: 'AI City Concierge', desc: 'Personalized recommendations in real-time.' },
  { icon: Car, title: 'Smart Transportation', desc: 'Book rides and track city mobility live.' },
  { icon: UtensilsCrossed, title: 'Food & Lifestyle', desc: 'One-tap food delivery and local discovery.' },
  { icon: Building2, title: 'Stay & Explore', desc: 'Accommodation, events, and city services in one app.' },
];

export default function OnboardingScreen() {
  return (
    <ScrollView className="flex-1 bg-background px-5 pt-16" contentContainerStyle={{ paddingBottom: 40 }}>
      <Text className="text-4xl font-bold text-white">AOneAll</Text>
      <Text className="mt-3 text-base text-zinc-300">Welcome to New Alamein smart ecosystem.</Text>

      <View className="mt-8 gap-4">
        {items.map(({ icon: Icon, title, desc }) => (
          <GlassCard key={title}>
            <View className="flex-row items-start gap-4">
              <View className="rounded-2xl bg-secondary p-3">
                <Icon size={20} color="#22D3EE" />
              </View>
              <View className="flex-1">
                <Text className="text-lg font-semibold text-white">{title}</Text>
                <Text className="mt-1 text-sm text-zinc-400">{desc}</Text>
              </View>
            </View>
          </GlassCard>
        ))}
      </View>

      <View className="mt-10 gap-3">
        <GradientButton title="Get Started" onPress={() => router.push('/(auth)/login')} />
        <GradientButton
          title="Create New Account"
          variant="secondary"
          onPress={() => router.push('/(auth)/register')}
        />
      </View>
    </ScrollView>
  );
}
