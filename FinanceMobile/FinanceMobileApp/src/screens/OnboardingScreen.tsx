import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

type Props = {
  onNext?: () => void;
  onSkip?: () => void;
  navigation?: {
    navigate: (name: string) => void;
  };
};

export default function OnboardingScreen({
  onNext,
  onSkip,
  navigation,
}: Props) {
  const handleNext = () => {
    if (onNext) {
      onNext();
    } else if (navigation) {
      navigation.navigate('OnboardingSecond');
    }
    console.log('Onboarding 1 -> Onboarding 2');
  };

  const handleSkip = () => {
    if (onSkip) {
      onSkip();
    } else if (navigation) {
      navigation.navigate('Login');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <TouchableOpacity
        style={styles.skip}
        onPress={handleSkip}
        activeOpacity={0.7}
      >
        <Text style={styles.skipText}>Өткізіп жіберу</Text>
      </TouchableOpacity>

      <View style={styles.top}>
        <Text style={styles.title}>
          Қаржыңызды оңай басқарыңыз
        </Text>

        <Text style={styles.subtitle}>
          Кірістер мен шығыстарды бір жерден бақылаңыз.
          Ақшаңызды тиімді жоспарлаңыз.
        </Text>
      </View>

      <View style={styles.illustration}>
        <View style={styles.circle}>
          <Text style={styles.emoji}>💰</Text>
        </View>

        <View style={styles.coin1}>
          <Text style={styles.coinText}>₸</Text>
        </View>

        <View style={styles.coin2}>
          <Text style={styles.coinText}>₸</Text>
        </View>
      </View>

      <View style={styles.bottom}>
        <View style={styles.dots}>
          <View style={styles.activeDot} />
          <View style={styles.dot} />
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleNext}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Келесі</Text>
        </TouchableOpacity>

        <Text style={styles.page}>1 / 2</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#5BCDA5',
    paddingHorizontal: 25,
    paddingTop: 55,
    paddingBottom: 35,
  },

  skip: {
    alignSelf: 'flex-end',
    padding: 10,
  },

  skipText: {
    color: '#174B49',
    fontSize: 14,
    fontWeight: '600',
  },

  top: {
    alignItems: 'center',
    marginTop: 35,
  },

  title: {
    color: '#174B49',
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 35,
  },

  subtitle: {
    color: '#245E54',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 23,
    marginTop: 15,
    paddingHorizontal: 10,
  },

  illustration: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  circle: {
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: '#E9F9E9',
    justifyContent: 'center',
    alignItems: 'center',
  },

  emoji: {
    fontSize: 105,
  },

  coin1: {
    position: 'absolute',
    top: '28%',
    left: '15%',
    width: 55,
    height: 55,
    borderRadius: 30,
    backgroundColor: '#F9D86A',
    justifyContent: 'center',
    alignItems: 'center',
  },

  coin2: {
    position: 'absolute',
    bottom: '25%',
    right: '12%',
    width: 48,
    height: 48,
    borderRadius: 25,
    backgroundColor: '#F9D86A',
    justifyContent: 'center',
    alignItems: 'center',
  },

  coinText: {
    color: '#9B7621',
    fontSize: 25,
    fontWeight: 'bold',
  },

  bottom: {
    alignItems: 'center',
  },

  dots: {
    flexDirection: 'row',
    gap: 9,
    marginBottom: 25,
  },

  activeDot: {
    width: 22,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#174B49',
  },

  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#D9F4E8',
  },

  button: {
    width: '100%',
    height: 55,
    backgroundColor: '#F5FFF7',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#174B49',
    fontSize: 17,
    fontWeight: 'bold',
  },

  page: {
    color: '#245E54',
    marginTop: 15,
    fontSize: 12,
  },
});