import React from 'react';
import OnboardingLayout from '@/components/ui/OnboardingLayout';

interface Onboarding2ScreenProps {
  onNext: () => void;
  onSkip: () => void;
}

export default function Onboarding2Screen({ onNext, onSkip }: Onboarding2ScreenProps) {
  return (
    <OnboardingLayout
      imageUri={require('@/assets/images/on2.jpeg')}
      title="Flexible Scheduling"
      description="Choose when you work. Update your schedule to match your preferences and commitments with ease."
      onContinue={onNext}
      showSkip={true}
      onSkip={onSkip}
    />
  );
}