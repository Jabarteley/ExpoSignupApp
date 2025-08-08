import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import AuthLayout from '@/components/ui/AuthLayout';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

interface CreatePasswordScreenProps {
  onBack: () => void;
  onNext: () => void;
}

export default function CreatePasswordScreen({ onBack, onNext }: CreatePasswordScreenProps) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <AuthLayout
      title="Create new password"
      subtitle="Your new password must be different from previously used passwords."
      onBack={onBack}
    >
      <View style={styles.inputContainer}>
        <Input
          label="New Password"
          placeholder="••••••••"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        <Input
          label="Confirm Password"
          placeholder="••••••••"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          style={{ marginTop: 15 }}
        />
      </View>

      <Button
        title="Reset Password"
        onPress={onNext}
        style={{ marginTop: 30 }}
      />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    marginTop: 20,
  },
});
