import { Text, View } from 'react-native';

export function EmptyState({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View className="items-center rounded-3xl border border-zinc-800 bg-secondary p-6">
      <Text className="text-base font-semibold text-white">{title}</Text>
      <Text className="mt-2 text-center text-zinc-400">{subtitle}</Text>
    </View>
  );
}
