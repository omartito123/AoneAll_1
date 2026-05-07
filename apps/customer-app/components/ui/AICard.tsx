import { Text, View } from 'react-native';
import { Sparkles } from 'lucide-react-native';

import { GlassCard } from './GlassCard';

export function AICard({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <GlassCard>
      <View className="flex-row items-start gap-3">
        <Sparkles color="#22D3EE" size={20} />
        <View className="flex-1">
          <Text className="text-base font-semibold text-white">{title}</Text>
          <Text className="mt-1 text-sm text-zinc-400">{subtitle}</Text>
        </View>
      </View>
    </GlassCard>
  );
}
