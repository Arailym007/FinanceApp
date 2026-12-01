
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

type Props = {
  onBack?: () => void;
  onContinue?: () => void;
  onSkip?: () => void;
};

export default function FingerprintScreen({
  onBack,
  onContinue,
  onSkip,
}: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
        >
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.fingerprintCircle}>
          <Text style={styles.fingerprintIcon}>◎</Text>
          <Text style={styles.fingerprintLines}>〰</Text>
        </View>

        <Text style={styles.title}>
          Саусақ ізімен кіру
        </Text>

        <Text style={styles.description}>
          Аккаунтыңызды қауіпсіз қорғау үшін
          саусақ ізі арқылы кіруді қосыңыз.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={onContinue}
        >
          <Text style={styles.buttonText}>
            Саусақ ізін қосу
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.skipButton}
          onPress={onSkip}
        >
          <Text style={styles.skipText}>
            Кейінірек
          </Text>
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  fingerprintCircle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#DDF8E9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 36,
  },
  fingerprintIcon: {
    fontSize: 100,
    color: '#5ACBA5',
    fontWeight: '300',
  },
  fingerprintLines: {
    fontSize: 32,
    color: '#5ACBA5',
    position: 'absolute',
    bottom: 35,
  },
  title: {
    fontSize: 25,
    fontWeight: '700',
    color: '#202020',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 14,
    color: '#777777',
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 40,
  },
  button: {
    width: '100%',
    height: 54,
    backgroundColor: '#5ACBA5',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  skipButton: {
    marginTop: 22,
    padding: 12,
  },
  skipText: {
    fontSize: 14,
    color: '#777777',
    fontWeight: '500',
  },
});
