import { Text, View } from 'react-native';

export function TopBar({ title }: { title: string }) {
  return (
    <View className="mb-5">
      <Text className="text-2xl font-bold text-white">{title}</Text>
    </View>
  );
}
