import { Pressable, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
};

export function GradientButton({ title, onPress, variant = 'primary' }: Props) {
  const colors = variant === 'primary' ? ['#3B82F6', '#7C3AED'] : ['#1f2937', '#111827'];

  return (
    <Pressable onPress={onPress}>
      <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} className="rounded-2xl px-4 py-4">
        <Text className="text-center text-base font-semibold text-white">{title}</Text>
      </LinearGradient>
    </Pressable>
  );
}
