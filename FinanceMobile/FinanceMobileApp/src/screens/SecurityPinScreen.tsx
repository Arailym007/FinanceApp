
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';

type Props = {
  onBack?: () => void;
  onContinue?: (pin: string) => void;
};

export default function SecurityPinScreen({
  onBack,
  onContinue,
}: Props) {
  const [pin, setPin] = useState('');

  const addNumber = (number: string) => {
    if (pin.length < 4) {
      setPin(pin + number);
    }
  };

  const deleteNumber = () => {
    setPin(pin.slice(0, -1));
  };

  const handleContinue = () => {
    if (pin.length !== 4) {
      Alert.alert('Ескерту', '4 таңбалы PIN-код енгізіңіз');
      return;
    }

    onContinue?.(pin);
  };

  const renderButton = (number: string) => (
    <TouchableOpacity
      key={number}
      style={styles.numberButton}
      onPress={() => addNumber(number)}
    >
      <Text style={styles.numberText}>{number}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.iconCircle}>
          <Text style={styles.lockIcon}>🔒</Text>
        </View>

        <Text style={styles.title}>Қауіпсіздік PIN-коды</Text>

        <Text style={styles.description}>
          Аккаунтыңызды қорғау үшін 4 таңбалы PIN-код орнатыңыз
        </Text>

        <View style={styles.pinContainer}>
          {[0, 1, 2, 3].map((index) => (
            <View
              key={index}
              style={[
                styles.pinCircle,
                pin.length > index && styles.pinCircleFilled,
              ]}
            >
              {pin.length > index && (
                <View style={styles.pinDot} />
              )}
            </View>
          ))}
        </View>

        <View style={styles.keypad}>
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(
            renderButton
          )}

          <View style={styles.emptyButton} />

          {renderButton('0')}

          <TouchableOpacity
            style={styles.numberButton}
            onPress={deleteNumber}
          >
            <Text style={styles.deleteText}>⌫</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
        >
          <Text style={styles.continueText}>Жалғастыру</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3FFF3',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: {
    fontSize: 32,
    color: '#222222',
    marginTop: -4,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingTop: 20,
  },
  iconCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#DDF8E9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  lockIcon: {
    fontSize: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#202020',
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#777777',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 28,
  },
  pinContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 18,
    marginBottom: 28,
  },
  pinCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: '#5ACBA5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinCircleFilled: {
    backgroundColor: '#5ACBA5',
  },
  pinDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  keypad: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  numberButton: {
    width: '30%',
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  numberText: {
    fontSize: 26,
    color: '#222222',
    fontWeight: '500',
  },
  deleteText: {
    fontSize: 25,
    color: '#222222',
  },
  emptyButton: {
    width: '30%',
    height: 58,
  },
  continueButton: {
    width: '100%',
    height: 54,
    backgroundColor: '#5ACBA5',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  continueText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
