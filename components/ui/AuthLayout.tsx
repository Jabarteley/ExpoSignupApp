import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  StatusBar, 
  TouchableOpacity, 
  SafeAreaView, 
  ScrollView 
} from 'react-native';
import { ChevronLeft } from 'lucide-react-native';

interface AuthLayoutProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  onBack?: () => void;
  onSkip?: () => void;
  showBackButton?: boolean;
}

function Logo() {
  return (
    <View style={logoStyles.container}>
      <View style={[logoStyles.logoCircle, logoStyles.logoCircleSmall, logoStyles.logoCircleLight]}>
        <Text style={[logoStyles.logoText, logoStyles.logoTextSmall, logoStyles.logoTextLight]}>
          A
        </Text>
      </View>
    </View>
  );
}

const logoStyles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 10,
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
  logoCircleLight: {
    backgroundColor: '#ffffff',
  },
  logoText: {
    fontWeight: 'bold',
  },
  logoTextSmall: {
    fontSize: 20,
  },
  logoTextLight: {
    color: '#000000',
  },
});

export default function AuthLayout({ 
  title, 
  subtitle, 
  children, 
  onBack, 
  onSkip,
  showBackButton = true 
}: AuthLayoutProps) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      {/* Black Top Section */}
      <View style={styles.header}>
        {/* Logo in top left */}
        <Logo />

        {/* Skip button floating top right */}
        {onSkip && (
          <TouchableOpacity style={styles.skipButton} onPress={onSkip}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        )}

        {/* Back button (optional) */}
        {showBackButton && onBack && (
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <ChevronLeft size={24} color="#fff" />
          </TouchableOpacity>
        )}

        {/* Title in black section */}
        <Text style={styles.headerTitle}>{title}</Text>

        {subtitle && <Text style={styles.headerSubtitle}>{subtitle}</Text>}
      </View>

      {/* White Bottom Section */}
      <ScrollView
        style={styles.formWrapper}
        contentContainerStyle={styles.formContent}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },

  header: {
    backgroundColor: '#000',
    paddingTop: 40,
    paddingBottom: 30,
    alignItems: 'center',
    position: 'relative',
    paddingHorizontal: 20,
  },

  skipButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 10,
  },
  skipText: { color: '#fff', fontSize: 14 },

  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 10,
  },

  headerTitle: {
    color: '#fff',
    fontSize: 16,
    marginTop: 12,
    textAlign: 'center',
  },
  headerSubtitle: {
    color: '#aaa',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 30,
    lineHeight: 20,
  },

  formWrapper: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -20,
  },

  formContent: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
  },
});