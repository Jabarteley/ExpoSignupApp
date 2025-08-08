import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import Splash1Screen from '@/components/screens/Splash1Screen';
import Splash2Screen from '@/components/screens/Splash2Screen';
import Onboarding1Screen from '@/components/screens/Onboarding1Screen';
import Onboarding2Screen from '@/components/screens/Onboarding2Screen';
import Onboarding3Screen from '@/components/screens/Onboarding3Screen';
import LoginScreen from '@/components/screens/LoginScreen';
import ForgotPasswordScreen from '@/components/screens/ForgotPasswordScreen';
import CreatePasswordScreen from '@/components/screens/CreatePasswordScreen';
import VerifyOTPScreen from '@/components/screens/VerifyOTPScreen';


export default function MainFlow() {
  const [currentScreen, setCurrentScreen] = useState('splash1');

  const goToLogin = () => setCurrentScreen('login');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash1':
        return <Splash1Screen onNext={() => setCurrentScreen('splash2')} />;
      case 'splash2':
        return (
          <Splash2Screen 
            onNext={() => setCurrentScreen('onboarding1')}
            onSkip={goToLogin}
          />
        );
      case 'onboarding1':
        return (
          <Onboarding1Screen 
            onNext={() => setCurrentScreen('onboarding2')}
            onSkip={goToLogin}
          />
        );
      case 'onboarding2':
        return (
          <Onboarding2Screen 
            onNext={() => setCurrentScreen('onboarding3')}
            onSkip={goToLogin}
          />
        );
      case 'onboarding3':
        return (
          <Onboarding3Screen 
            onNext={goToLogin}
            onSkip={goToLogin}
          />
        );
      case 'login':
        return (
          <LoginScreen 
            onForgotPassword={() => setCurrentScreen('forgotPassword')}
            onLogin={() => setCurrentScreen('splash1')} // Demo reset
            onSignUp={function (): void {
              throw new Error('Function not implemented.');
            } }          />
        );
      case 'forgotPassword':
  return (
    <ForgotPasswordScreen
      onBack={() => setCurrentScreen('login')}
      onNext={() => setCurrentScreen('verifyOtp')}
    />
  );
case 'verifyOtp':
  return (
    <VerifyOTPScreen
      onBack={() => setCurrentScreen('forgotPassword')}
      onNext={() => setCurrentScreen('createPassword')}
    />
  );
case 'createPassword':
  return (
    <CreatePasswordScreen
      onBack={() => setCurrentScreen('verifyOtp')}
      onNext={() => setCurrentScreen('login')}
    />
  );

      default:
        return <Splash1Screen onNext={() => setCurrentScreen('splash2')} />;
    }
  };

  return <View style={styles.container}>{renderScreen()}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});