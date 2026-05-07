import { PropsWithChildren } from 'react';
import { Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

type Props = PropsWithChildren<{
  title: string;
  subtitle: string;
}>;

export function AuthShell({ title, subtitle, children }: Props) {
  return (
    <LinearGradient colors={['#050505', '#111111']} className="flex-1 px-5 pt-20">
      <Text className="text-3xl font-bold text-white">{title}</Text>
      <Text className="mt-2 text-zinc-400">{subtitle}</Text>
      <View className="mt-8 rounded-3xl border border-zinc-800 bg-secondary p-5">{children}</View>
    </LinearGradient>
  );
}
