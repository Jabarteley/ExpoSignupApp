import React from 'react';
import OnboardingLayout from '@/components/ui/OnboardingLayout';

interface Onboarding1ScreenProps {
  onNext: () => void;
  onSkip: () => void;
}

export default function Onboarding1Screen({ onNext, onSkip }: Onboarding1ScreenProps) {
  return (
    <OnboardingLayout
      imageUri={require('@/assets/images/on1.jpeg')}
      title="Manage Work Orders Seamlessly"
      description="View, track, and complete work orders efficiently. Your orders are organized and accessible anytime you need them."
      onContinue={onNext}
      showSkip={true}
      onSkip={onSkip}
    />
  );
}