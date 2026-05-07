import { View, Text } from 'react-native';
import { router } from 'expo-router';

import { AuthShell } from '@/components/auth/AuthShell';
import { AppInput } from '@/components/ui/AppInput';
import { GradientButton } from '@/components/ui/GradientButton';

export default function RegisterScreen() {
  return (
    <AuthShell title="Create account" subtitle="Join New Alamein digital lifestyle">
      <View className="gap-4">
        <AppInput label="Full Name" placeholder="Your name" />
        <AppInput label="Email" placeholder="you@example.com" keyboardType="email-address" />
        <AppInput label="Phone" placeholder="+20 1X XXX XXXX" keyboardType="phone-pad" />
        <AppInput label="Password" placeholder="••••••••" secureTextEntry />
        <GradientButton title="Register" onPress={() => router.push('/(auth)/otp')} />
      </View>

      <Text className="mt-6 text-center text-zinc-400" onPress={() => router.back()}>
        Already have an account? <Text className="text-cyan-300">Login</Text>
      </Text>
    </AuthShell>
  );
}
