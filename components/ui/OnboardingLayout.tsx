import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import Button from './Button';

const { height } = Dimensions.get('window');

interface OnboardingLayoutProps {
  imageUri: string | number; 
  title: string;
  description: string;
  onContinue: () => void;
  showSkip?: boolean;
  onSkip?: () => void;
}


export default function OnboardingLayout({
  imageUri,
  title,
  description,
  onContinue,
  showSkip = false,
  onSkip,
}: OnboardingLayoutProps) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      {/* Floating Skip Button */}
      {showSkip && (
        <View style={styles.skipContainer}>
          <TouchableOpacity onPress={onSkip}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Image section */}
      <View style={styles.imageWrapper}>
        <Image
  source={
    typeof imageUri === 'string'
      ? { uri: imageUri } // Remote URL
      : imageUri // Local require/import
  }
  style={styles.image}
  resizeMode="cover"
/>

      </View>

      {/* Black overlay covering all the way down */}
      <View style={styles.overlay}>
        <View style={styles.textWrapper}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>

        {/* Continue Button */}
        <View style={styles.buttonContainer}>
          <Button title="Continue" onPress={onContinue} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  skipContainer: {
    position: 'absolute',
    top: 50,
    right: 24,
    zIndex: 10,
  },
  skipText: {
    fontSize: 14,
    color: '#fff',
  },
  imageWrapper: {
    height: height * 0.55,
    width: '100%',
  },
  image: {
    flex: 1,
    width: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: '#000',
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
    marginTop: -32, // overlap with image
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    justifyContent: 'space-between',
  },
  textWrapper: {
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 32,
  },
  description: {
    fontSize: 16,
    color: '#ccc',
    textAlign: 'center',
    lineHeight: 22,
  },
  buttonContainer: {
    width: '100%',
  },
});
