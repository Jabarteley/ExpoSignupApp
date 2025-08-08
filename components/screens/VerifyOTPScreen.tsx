import React, { useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import AuthLayout from '@/components/ui/AuthLayout';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

interface VerifyOTPScreenProps {
  onBack: () => void;
  onNext: () => void;
}

export default function VerifyOTPScreen({ onBack, onNext }: VerifyOTPScreenProps) {
  const [otp, setOtp] = useState('');

  return (
    <AuthLayout
      title="Verify it’s you"
      subtitle="Enter the 6-digit code sent to your email to confirm your identity."
      onBack={onBack}
    >
      <View style={styles.otpContainer}>
        <Input
          label="Verification Code"
          placeholder="••••••"
          keyboardType="numeric"
          maxLength={6}
          value={otp}
          onChangeText={setOtp}
        />
      </View>

      <Text style={styles.resendText}>
        Didn’t get the code? <Text style={styles.resendLink}>Resend</Text>
      </Text>

      <Button
        title="Continue"
        onPress={onNext}
        style={{ marginTop: 30 }}
      />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  otpContainer: {
    marginTop: 20,
  },
  resendText: {
    marginTop: 15,
    textAlign: 'center',
    fontSize: 14,
    color: '#777',
  },
  resendLink: {
    color: '#007BFF',
    fontWeight: '600',
  },
});
