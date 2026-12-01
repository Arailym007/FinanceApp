
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

// Бастапқы экрандар
import LaunchScreen from './src/screens/LaunchScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import OnboardingSecondScreen from './src/screens/OnboardingSecondScreen';
import LoginScreen from './src/screens/LoginScreen';

// Тіркелу экрандары
import CreateAccountScreen from './src/screens/CreateAccountScreen';
import ForgotPasswordScreen from './src/screens/ForgotPasswordScreen';
import SecurityPinScreen from './src/screens/SecurityPinScreen';
import NewPasswordScreen from './src/screens/NewPasswordScreen';
import PasswordChangedScreen from './src/screens/PasswordChangedScreen';
import FingerprintScreen from './src/screens/FingerprintScreen';

// Қаржы экрандары
import HomeScreen from './src/screens/HomeScreen';
import NotificationScreen from './src/screens/NotificationScreen';
import AccountBalanceScreen from './src/screens/AccountBalanceScreen';
import QuickAnalysisScreen from './src/screens/QuickAnalysisScreen';
import TransactionScreen from './src/screens/TransactionScreen';
import AnalysisScreen from './src/screens/AnalysisScreen';

// Қосымша экрандар
import {
  ProfileScreen,
  CardsScreen,
  TransferScreen,
} from './src/screens/ExtraScreens';

type ScreenName =
  | 'Launch'
  | 'Onboarding'
  | 'OnboardingSecond'
  | 'Login'
  | 'CreateAccount'
  | 'ForgotPassword'
  | 'SecurityPin'
  | 'NewPassword'
  | 'PasswordChanged'
  | 'Fingerprint'
  | 'Home'
  | 'Notification'
  | 'AccountBalance'
  | 'QuickAnalysis'
  | 'Transaction'
  | 'Analysis'
  | 'Cards'
  | 'Profile'
  | 'Transfer';

export default function App() {
  // Қосымша LaunchScreen-нен басталады
  const [screen, setScreen] = useState<ScreenName>('Launch');
  const [pin, setPin] = useState('');

  // LaunchScreen 2 секундтан кейін onboarding-ке өтеді
  useEffect(() => {
    if (screen !== 'Launch') return;

    const timer = setTimeout(() => {
      setScreen('Onboarding');
    }, 2000);

    return () => clearTimeout(timer);
  }, [screen]);

  const goTo = (name: string) => {
    setScreen(name as ScreenName);
  };

  const goBack = () => {
    switch (screen) {
      case 'Onboarding':
        goTo('Launch');
        break;

      case 'OnboardingSecond':
        goTo('Onboarding');
        break;

      case 'Login':
        goTo('OnboardingSecond');
        break;

      case 'CreateAccount':
      case 'ForgotPassword':
        goTo('Login');
        break;

      case 'SecurityPin':
        goTo('ForgotPassword');
        break;

      case 'NewPassword':
        goTo('SecurityPin');
        break;

      case 'PasswordChanged':
        goTo('Login');
        break;

      case 'Fingerprint':
        goTo('SecurityPin');
        break;

      default:
        goTo('Home');
        break;
    }
  };

  const navigation = {
    navigate: goTo,
    goBack,
  };

  // Экрандарға берілетін байланыстар
  const props: any = {
    navigation,
    onBack: goBack,

    // Launch және onboarding
    onGetStarted: () => goTo('Onboarding'),

    onNext: () => {
      if (screen === 'Onboarding') {
        goTo('OnboardingSecond');
      } else if (screen === 'OnboardingSecond') {
        goTo('Login');
      }
    },

    onSkip: () => goTo('Login'),
    onStart: () => goTo('Login'),

    // Login және тіркелу
    onLogin: () => goTo('Home'),
    onSignIn: () => goTo('Home'),
    onSignUp: () => goTo('CreateAccount'),
    onRegister: () => goTo('CreateAccount'),
    onCreateAccount: () => goTo('CreateAccount'),

    // Құпиясөзді қалпына келтіру
    onForgotPassword: () => goTo('ForgotPassword'),
    onContinueToPin: () => goTo('SecurityPin'),

    onContinueToPassword: (enteredPin?: string) => {
      if (enteredPin) {
        setPin(enteredPin);
      }

      goTo('NewPassword');
    },

    onPasswordChanged: () => goTo('PasswordChanged'),
    onFingerprint: () => goTo('Fingerprint'),

    // Басты бет
    onHome: () => goTo('Home'),
    onNotification: () => goTo('Notification'),
    onBalance: () => goTo('AccountBalance'),
    onAnalysis: () => goTo('Analysis'),
    onQuickAnalysis: () => goTo('QuickAnalysis'),
    onTransaction: () => goTo('Transaction'),
    onCards: () => goTo('Cards'),
    onProfile: () => goTo('Profile'),
    onTransfer: () => goTo('Transfer'),

    onContinue: () => {
      if (screen === 'PasswordChanged') {
        goTo('Login');
      } else if (screen === 'Fingerprint') {
        goTo('Home');
      } else {
        goTo('Home');
      }
    },

    savedPin: pin,
  };

  switch (screen) {
    // 1. Launch
    case 'Launch':
      return (
        <LaunchScreen
          {...props}
          onNext={() => goTo('Onboarding')}
          onContinue={() => goTo('Onboarding')}
          onGetStarted={() => goTo('Onboarding')}
        />
      );

    // 2. Onboarding 1
    case 'Onboarding':
      return (
        <OnboardingScreen
          {...props}
          onNext={() => goTo('OnboardingSecond')}
          onContinue={() => goTo('OnboardingSecond')}
          onSkip={() => goTo('Login')}
        />
      );

    // 3. Onboarding 2
    case 'OnboardingSecond':
      return (
        <OnboardingSecondScreen
          {...props}
          onNext={() => goTo('Login')}
          onContinue={() => goTo('Login')}
          onStart={() => goTo('Login')}
          onSkip={() => goTo('Login')}
        />
      );

    // 4. Login
    case 'Login':
      return <LoginScreen {...props} />;

    // 5. Create Account
    case 'CreateAccount':
      return <CreateAccountScreen {...props} />;

    // 6. Forgot Password
    case 'ForgotPassword':
      return <ForgotPasswordScreen {...props} />;

    // 7. Security Pin
    case 'SecurityPin':
      return (
        <SecurityPinScreen
          {...props}
          onContinue={props.onContinueToPassword}
        />
      );

    // 8. New Password
    case 'NewPassword':
      return (
        <NewPasswordScreen
          {...props}
          onContinue={() => goTo('PasswordChanged')}
        />
      );

    // 9. Password Changed
    case 'PasswordChanged':
      return (
        <PasswordChangedScreen
          {...props}
          onContinue={() => goTo('Login')}
        />
      );

    // 10. Fingerprint
    case 'Fingerprint':
      return (
        <FingerprintScreen
          {...props}
          onContinue={() => goTo('Home')}
          onSkip={() => goTo('Home')}
        />
      );

    // 11. Home
    case 'Home':
      return <HomeScreen {...props} />;

    // 12. Notification
    case 'Notification':
      return <NotificationScreen {...props} />;

    // 13. Account Balance
    case 'AccountBalance':
      return <AccountBalanceScreen {...props} />;

    // 14. Quick Analysis
    case 'QuickAnalysis':
      return <QuickAnalysisScreen {...props} />;

    // 15. Transaction
    case 'Transaction':
      return <TransactionScreen {...props} />;

    // 16. Analysis
    case 'Analysis':
      return <AnalysisScreen {...props} />;

    // 17. Cards
    case 'Cards':
      return (
        <CardsScreen
          {...props}
          onHome={() => goTo('Home')}
        />
      );

    // 18. Profile
    case 'Profile':
      return (
        <ProfileScreen
          {...props}
          onHome={() => goTo('Home')}
        />
      );

    // 19. Transfer
    case 'Transfer':
      return (
        <TransferScreen
          {...props}
          onHome={() => goTo('Home')}
        />
      );

    default:
      return <LaunchScreen {...props} />;
  }
}
