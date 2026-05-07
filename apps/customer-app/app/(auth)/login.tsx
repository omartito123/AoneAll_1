import { View, Text } from 'react-native';
import { router } from 'expo-router';

import { AuthShell } from '@/components/auth/AuthShell';
import { AppInput } from '@/components/ui/AppInput';
import { GradientButton } from '@/components/ui/GradientButton';
import { useAuthStore } from '@/store/authStore';

export default function LoginScreen() {
  const login = useAuthStore((s) => s.login);

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to your smart city account">
      <View className="gap-4">
        <AppInput label="Email" placeholder="hello@aoneall.city" keyboardType="email-address" />
        <AppInput label="Password" placeholder="••••••••" secureTextEntry />
        <GradientButton
          title="Login"
          onPress={async () => {
            await login({ id: '1', name: 'Omar', email: 'hello@aoneall.city' }, 'demo-token');
            router.replace('/(tabs)/home');
          }}
        />
      </View>

      <Text className="mt-6 text-center text-zinc-400" onPress={() => router.push('/(auth)/register')}>
        New here? <Text className="text-cyan-300">Create account</Text>
      </Text>
    </AuthShell>
  );
}
