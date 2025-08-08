import React from 'react';
import OnboardingLayout from '@/components/ui/OnboardingLayout';

interface Splash2ScreenProps {
  onNext: () => void;
  onSkip: () => void;
}

export default function Splash2Screen({ onNext, onSkip }: Splash2ScreenProps) {
  return (
    <OnboardingLayout
      imageUri={require('@/assets/images/splash2.jpeg')}
      title="Jobs at Your Fingertips"
      description="Access and manage all your work orders directly from your mobile device. Stay connected and productive wherever you are."
      onContinue={onNext}
      showSkip={true}
      onSkip={onSkip}
    />
  );
}