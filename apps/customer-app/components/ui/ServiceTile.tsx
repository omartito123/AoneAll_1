import { Text, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';

import { GlassCard } from './GlassCard';

type Props = {
  title: string;
  Icon: LucideIcon;
};

export function ServiceTile({ title, Icon }: Props) {
  return (
    <GlassCard>
      <View className="items-center gap-2">
        <Icon color="#22D3EE" size={22} />
        <Text className="text-center text-xs text-white">{title}</Text>
      </View>
    </GlassCard>
  );
}
