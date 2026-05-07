import { View } from 'react-native';

export function Skeleton({ className }: { className?: string }) {
  return <View className={`animate-pulse rounded-2xl bg-zinc-800 ${className ?? ''}`} />;
}
