import { Text, TextInput, TextInputProps, View } from 'react-native';

type Props = TextInputProps & {
  label: string;
};

export function AppInput({ label, ...props }: Props) {
  return (
    <View className="gap-2">
      <Text className="text-sm text-zinc-300">{label}</Text>
      <TextInput
        placeholderTextColor="#525252"
        className="rounded-2xl border border-zinc-800 bg-background px-4 py-3 text-white"
        {...props}
      />
    </View>
  );
}
