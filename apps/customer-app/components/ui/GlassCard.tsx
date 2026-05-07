import { PropsWithChildren } from 'react';
import { View } from 'react-native';

export function GlassCard({ children }: PropsWithChildren) {
  return <View className="rounded-3xl border border-zinc-800 bg-secondary/90 p-4">{children}</View>;
}
