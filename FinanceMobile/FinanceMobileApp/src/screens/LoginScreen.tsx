import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  ScrollView,
} from 'react-native';

type Props = {
  onContinue?: () => void;
  onRegister?: () => void;
};

export default function LoginScreen({
  onContinue,
  onRegister,
}: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Ескерту', 'Барлық өрісті толтырыңыз');
      return;
    }

    if (onContinue) {
      onContinue();
    } else {
      Alert.alert('FinWise', 'Сәтті кірдіңіз!');
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <StatusBar barStyle="dark-content"  />

      <View style={styles.logo}>
        <Text style={styles.logoIcon}>↗</Text>
        <Text style={styles.logoText}>FinWise</Text>
      </View>

      <Text style={styles.title}>Қош келдіңіз!</Text>
      <Text style={styles.subtitle}>
        Қаржыңызды басқаруды бүгіннен бастаңыз
      </Text>

      <View style={styles.form}>
        <Text style={styles.label}>Электрондық пошта</Text>
        <TextInput
          style={styles.input}
          placeholder="example@gmail.com"
          placeholderTextColor="#A3B8AC"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Құпиясөз</Text>
        <TextInput
          style={styles.input}
          placeholder="Құпиясөзіңізді енгізіңіз"
          placeholderTextColor="#A3B8AC"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.forgot}
          onPress={() => Alert.alert('FinWise', 'Құпиясөзді қалпына келтіру')}
        >
          <Text style={styles.forgotText}>Құпиясөзді ұмыттыңыз ба?</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
        >
          <Text style={styles.loginButtonText}>Кіру</Text>
        </TouchableOpacity>

        <View style={styles.bottom}>
          <Text style={styles.bottomText}>Аккаунтыңыз жоқ па? </Text>
          <TouchableOpacity onPress={onRegister}>
            <Text style={styles.registerText}>Тіркелу</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.footer}>
        FinWise — қаржыңыз әрдайым бақылауда
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F5FFF7',
    paddingHorizontal: 25,
    justifyContent: 'center',
  },
  logo: {
    alignItems: 'center',
    marginBottom: 45,
  },
  logoIcon: {
    fontSize: 65,
    color: '#5BCDA5',
    fontWeight: 'bold',
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#5BCDA5',
  },
  title: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#174B49',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#78958A',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 35,
  },
  form: {
    width: '100%',
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#174B49',
    marginBottom: 9,
    marginTop: 15,
  },
  input: {
    height: 55,
    borderWidth: 1,
    borderColor: '#DCECE2',
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#174B49',
  },
  forgot: {
    alignSelf: 'flex-end',
    marginTop: 13,
  },
  forgotText: {
    color: '#43B991',
    fontSize: 13,
    fontWeight: '600',
  },
  loginButton: {
    height: 55,
    backgroundColor: '#5BCDA5',
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },
  bottomText: {
    color: '#78958A',
    fontSize: 14,
  },
  registerText: {
    color: '#43B991',
    fontWeight: 'bold',
    fontSize: 14,
  },
  footer: {
    textAlign: 'center',
    color: '#A3B8AC',
    fontSize: 12,
    marginTop: 45,
    marginBottom: 20,
  },
});