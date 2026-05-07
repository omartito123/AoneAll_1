import { Text, View } from 'react-native';

import { GlassCard } from '@/components/ui/GlassCard';

export function HomeSection({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <GlassCard>
      <Text className="text-base font-semibold text-white">{title}</Text>
      <Text className="mt-1 text-sm text-zinc-400">{subtitle}</Text>
    </GlassCard>
  );
}
