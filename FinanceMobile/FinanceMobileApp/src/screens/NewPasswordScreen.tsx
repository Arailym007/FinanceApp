
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';

type Props = {
  onBack?: () => void;
  onContinue?: () => void;
};

export default function NewPasswordScreen({
  onBack,
  onContinue,
}: Props) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleContinue = () => {
    if (password.length < 6) {
      Alert.alert(
        'Ескерту',
        'Құпиясөз кемінде 6 таңбадан тұруы керек'
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        'Ескерту',
        'Құпиясөздер бір-біріне сәйкес келмейді'
      );
      return;
    }

    onContinue?.();
    Alert.alert('Сәтті!', 'Жаңа құпиясөз орнатылды');
  };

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
        <View style={styles.iconCircle}>
          <Text style={styles.lockIcon}>🔐</Text>
        </View>

        <Text style={styles.title}>Жаңа құпиясөз</Text>

        <Text style={styles.description}>
          Аккаунтыңызға кіру үшін жаңа құпиясөз жасаңыз
        </Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Жаңа құпиясөз</Text>

          <View style={styles.passwordBox}>
            <TextInput
              style={styles.input}
              placeholder="Құпиясөз енгізіңіз"
              placeholderTextColor="#A0A0A0"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
            >
              <Text style={styles.showText}>
                {showPassword ? 'Жасыру' : 'Көрсету'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Құпиясөзді растау</Text>

          <View style={styles.passwordBox}>
            <TextInput
              style={styles.input}
              placeholder="Құпиясөзді қайталаңыз"
              placeholderTextColor="#A0A0A0"
              secureTextEntry={!showConfirmPassword}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />

            <TouchableOpacity
              onPress={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
            >
              <Text style={styles.showText}>
                {showConfirmPassword ? 'Жасыру' : 'Көрсету'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.tip}>
          Құпиясөз кемінде 6 таңбадан тұруы керек
        </Text>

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
    paddingHorizontal: 24,
    paddingTop: 35,
  },
  iconCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#DDF8E9',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 24,
  },
  lockIcon: {
    fontSize: 32,
  },
  title: {
    fontSize: 25,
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
    marginBottom: 32,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 10,
  },
  passwordBox: {
    height: 56,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#222222',
  },
  showText: {
    fontSize: 12,
    color: '#5ACBA5',
    fontWeight: '600',
  },
  tip: {
    fontSize: 12,
    color: '#888888',
    marginTop: -4,
    marginBottom: 28,
  },
  continueButton: {
    height: 54,
    backgroundColor: '#5ACBA5',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
