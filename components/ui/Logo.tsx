import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface LogoProps {
  size?: 'small' | 'large';
  showText?: boolean;
  color?: 'light' | 'dark';
}

export default function Logo({ size = 'small', showText = false, color = 'light' }: LogoProps) {
  const isLarge = size === 'large';
  const isDark = color === 'dark';
  
  return (
    <View style={styles.container}>
      <View style={[
        styles.logoCircle, 
        isLarge ? styles.logoCircleLarge : styles.logoCircleSmall,
        isDark ? styles.logoCircleDark : styles.logoCircleLight
      ]}>
        <Text style={[
          styles.logoText,
          isLarge ? styles.logoTextLarge : styles.logoTextSmall,
          isDark ? styles.logoTextDark : styles.logoTextLight
        ]}>
          A
        </Text>
      </View>
      {showText && (
        <Text style={[
          styles.brandText,
          isLarge ? styles.brandTextLarge : styles.brandTextSmall,
          isDark ? styles.brandTextDark : styles.brandTextLight
        ]}>
          Asher Solutions
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  logoCircle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoCircleSmall: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  logoCircleLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  logoCircleLight: {
    backgroundColor: '#ffffff',
  },
  logoCircleDark: {
    backgroundColor: '#000000',
    borderWidth: 1,
    borderColor: '#333333',
  },
  logoText: {
    fontWeight: 'bold',
  },
  logoTextSmall: {
    fontSize: 20,
  },
  logoTextLarge: {
    fontSize: 36,
  },
  logoTextLight: {
    color: '#000000',
  },
  logoTextDark: {
    color: '#ffffff',
  },
  brandText: {
    fontWeight: '300',
    letterSpacing: 0.5,
  },
  brandTextSmall: {
    fontSize: 14,
    marginTop: 8,
  },
  brandTextLarge: {
    fontSize: 16,
    marginTop: 16,
  },
  brandTextLight: {
    color: '#ffffff',
  },
  brandTextDark: {
    color: '#000000',
  },
});