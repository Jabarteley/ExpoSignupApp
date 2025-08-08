import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AuthLayout from '@/components/ui/AuthLayout';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';


interface LoginScreenProps {
  onForgotPassword: () => void;
  onLogin: () => void;
  onSignUp: () => void;
  onSkip?: () => void;
}

export default function LoginScreen({ onForgotPassword, onLogin, onSignUp, onSkip }: LoginScreenProps) {
  return (
    <AuthLayout 
      title="Sign in to your vendor portal"
      onSkip={onSkip}
      showBackButton={false}
    >
      <Input
        label="Phone number"
        placeholder="Enter registered phone number"
      />

      <Input
        label="Password"
        placeholder="Enter password"
        secureTextEntry
      />

      <View style={styles.rememberForgot}>
        <TouchableOpacity>
          <Text style={styles.rememberText}>Remember me</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onForgotPassword}>
          <Text style={styles.forgotPasswordText}>Forgot password?</Text>
        </TouchableOpacity>
      </View>

      <Button title="Continue" onPress={onLogin} style={styles.loginButton} />

      <TouchableOpacity onPress={onSignUp} style={styles.signupContainer}>
        <Text style={styles.signupText}>
          Don’t have an account? <Text style={styles.signupLink}>Sign up</Text>
        </Text>
      </TouchableOpacity>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  rememberForgot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 16,
  },
  rememberText: { fontSize: 14, color: '#333' },
  forgotPasswordText: { fontSize: 14, color: '#000' },
  loginButton: { marginTop: 8 },
  signupContainer: { marginTop: 16, alignItems: 'center' },
  signupText: { fontSize: 14, color: '#555' },
  signupLink: { color: '#000', fontWeight: '600' },
});
