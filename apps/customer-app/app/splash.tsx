import { useEffect } from 'react';
import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => router.replace('/(auth)/onboarding'), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient colors={['#050505', '#111111', '#050505']} className="flex-1 items-center justify-center">
      <Animated.View entering={FadeIn.duration(700)} exiting={FadeOut.duration(400)} className="items-center">
        <Text className="text-5xl font-bold text-white">AOneAll</Text>
        <Text className="mt-4 text-sm text-cyan-300">The Operating System of Smart Cities.</Text>
      </Animated.View>
    </LinearGradient>
  );
}
