import { PropsWithChildren } from 'react';
import { ScrollView, View } from 'react-native';

export function Screen({ children }: PropsWithChildren) {
  return (
    <View className="flex-1 bg-background">
      <ScrollView className="flex-1 px-5 pt-12" contentContainerStyle={{ paddingBottom: 32 }}>
        {children}
      </ScrollView>
    </View>
  );
}
