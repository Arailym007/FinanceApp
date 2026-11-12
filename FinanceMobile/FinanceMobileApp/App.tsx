import React, { useState } from 'react';
import { View, Alert } from 'react-native';

import LaunchScreen from './src/screens/LaunchScreen';
import LoginScreen from './src/screens/LoginScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import OnboardingSecondScreen from './src/screens/OnboardingSecondScreen';

type Screen = 'launch' | 'onboarding' | 'onboardingSecond' | 'login';

export default function App() {
  const [screen, setScreen] = useState<Screen>('launch');

  if (screen === 'launch') {
    return (
      <LaunchScreen
        onFinish={() => setScreen('onboarding')}
      />
    );
  }

  if (screen === 'onboarding') {
    return (
      <OnboardingScreen
        onNext={() => setScreen('onboardingSecond')}
        onSkip={() => setScreen('login')}
      />
    );
  }

  if (screen === 'onboardingSecond') {
    return (
      <OnboardingSecondScreen
        onNext={() => setScreen('login')}
        onBack={() => setScreen('onboarding')}
      />
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <LoginScreen
        onContinue={() => {
          Alert.alert('FinWise', 'Кіру функциясы келесі кезеңде қосылады.');
        }}
        onRegister={() => {
          Alert.alert('FinWise', 'Тіркелу функциясы келесі кезеңде қосылады.');
        }}
      />
    </View>
  );
}