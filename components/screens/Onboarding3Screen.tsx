import React from 'react';
import OnboardingLayout from '@/components/ui/OnboardingLayout';

interface Onboarding3ScreenProps {
  onNext: () => void;
  onSkip: () => void;
}

export default function Onboarding3Screen({ onNext, onSkip }: Onboarding3ScreenProps) {
  return (
    <OnboardingLayout
      imageUri={require('@/assets/images/on3.jpeg')}
      title="Never Miss a Beat"
      description="Get instant notifications and stay updated on important changes. Keep your projects moving forward."
      onContinue={onNext}
      showSkip={true}
      onSkip={onSkip}
    />
  );
}