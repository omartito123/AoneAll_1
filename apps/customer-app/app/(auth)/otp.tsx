import { View, Text } from 'react-native';
import { router } from 'expo-router';

import { AuthShell } from '@/components/auth/AuthShell';
import { AppInput } from '@/components/ui/AppInput';
import { GradientButton } from '@/components/ui/GradientButton';

export default function OtpScreen() {
  return (
    <AuthShell title="OTP Verification" subtitle="Enter the 6-digit code sent to your phone">
      <View className="gap-4">
        <AppInput label="Verification Code" placeholder="123456" keyboardType="number-pad" />
        <GradientButton title="Verify" onPress={() => router.replace('/(tabs)/home')} />
      </View>
      <Text className="mt-6 text-center text-zinc-400">Resend code in 00:21</Text>
    </AuthShell>
  );
}
