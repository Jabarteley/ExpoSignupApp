import React from 'react';
import AuthLayout from '@/components/ui/AuthLayout';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

interface ForgotPasswordScreenProps {
  onBack: () => void;
  onNext: () => void;
}

export default function ForgotPasswordScreen({ onBack, onNext }: ForgotPasswordScreenProps) {
  return (
    <AuthLayout 
      title="Forgot your password?"
      subtitle="We're here to help you reset your password and regain access to your account."
      onBack={onBack}
    >
      <Input
        label="Email address"
        placeholder=""
        keyboardType="email-address"
        autoCapitalize="none"
      />
      
      <Button 
        title="Send reset instructions" 
        onPress={onNext}
        style={{ marginTop: 20 }}
      />
    </AuthLayout>
  );
}