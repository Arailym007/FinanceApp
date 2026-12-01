
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

type Props = {
  onContinue?: () => void;
};

export default function PasswordChangedScreen({
  onContinue,
}: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.successCircle}>
          <Text style={styles.checkMark}>✓</Text>
        </View>

        <Text style={styles.title}>
          Құпиясөз өзгертілді!
        </Text>

        <Text style={styles.description}>
          Жаңа құпиясөзіңіз сәтті орнатылды.
          Енді аккаунтыңызға жаңа құпиясөз арқылы кіре аласыз.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={onContinue}
        >
          <Text style={styles.buttonText}>
            Кіру бетіне өту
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
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  successCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#DDF8E9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  checkMark: {
    fontSize: 60,
    color: '#5ACBA5',
    fontWeight: '700',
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
});
