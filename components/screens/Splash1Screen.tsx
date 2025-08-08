import React, { useEffect } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import Logo from '@/components/ui/Logo';

interface Splash1ScreenProps {
  onNext: () => void;
}

export default function Splash1Screen({ onNext }: Splash1ScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onNext();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <Logo size="large" showText={true} color="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
});