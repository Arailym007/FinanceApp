
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';

export default function CreateAccountScreen({ navigation }: any) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignUp = () => {
    if (
      !fullName ||
      !email ||
      !mobile ||
      !birthDate ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert('Қате', 'Барлық өрістерді толтырыңыз');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Қате', 'Құпиясөздер сәйкес келмейді');
      return;
    }

    Alert.alert('Сәтті', 'Аккаунт сәтті құрылды');
  };

  const renderInput = (
    label: string,
    placeholder: string,
    value: string,
    setValue: (text: string) => void,
    secureTextEntry = false
  ) => (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#8AA99F"
        value={value}
        onChangeText={setValue}
        secureTextEntry={secureTextEntry}
        autoCapitalize="none"
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.title}>Аккаунт құру</Text>

        <View style={styles.form}>
          {renderInput(
            'Толық аты-жөні',
            'Аты-жөніңізді енгізіңіз',
            fullName,
            setFullName
          )}

          {renderInput(
            'Электрондық пошта',
            'example@example.com',
            email,
            setEmail
          )}

          {renderInput(
            'Телефон нөмірі',
            '+7 777 123 45 67',
            mobile,
            setMobile
          )}

          {renderInput(
            'Туған күні',
            'КК / АА / ЖЖЖЖ',
            birthDate,
            setBirthDate
          )}

          {renderInput(
            'Құпиясөз',
            'Құпиясөзді енгізіңіз',
            password,
            setPassword,
            true
          )}

          {renderInput(
            'Құпиясөзді растау',
            'Құпиясөзді қайталаңыз',
            confirmPassword,
            setConfirmPassword,
            true
          )}

          <Text style={styles.terms}>
            Жалғастыру арқылы сіз
            {'\n'}
            <Text style={styles.bold}>Пайдалану шарттары</Text> мен
            {' '}
            <Text style={styles.bold}>Құпиялылық саясатына</Text>
            {' '} келісесіз.
          </Text>

          <TouchableOpacity
            style={styles.signUpButton}
            onPress={handleSignUp}
          >
            <Text style={styles.signUpText}>Тіркелу</Text>
          </TouchableOpacity>

          <View style={styles.loginRow}>
            <Text style={styles.loginText}>
              Аккаунтыңыз бар ма?
            </Text>

            <TouchableOpacity
              onPress={() => navigation?.navigate('Login')}
            >
              <Text style={styles.loginLink}> Кіру</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#5ACBA5',
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: 65,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#183F3B',
    textAlign: 'center',
    marginBottom: 70,
  },
  form: {
    flex: 1,
    backgroundColor: '#F3FFF3',
    borderTopLeftRadius: 90,
    borderTopRightRadius: 90,
    paddingHorizontal: 30,
    paddingTop: 40,
    paddingBottom: 35,
  },
  inputGroup: {
    marginBottom: 22,
  },
  label: {
    fontSize: 17,
    fontWeight: '600',
    color: '#343B38',
    marginLeft: 12,
    marginBottom: 8,
  },
  input: {
    height: 56,
    backgroundColor: '#E2F5E3',
    borderRadius: 30,
    paddingHorizontal: 25,
    fontSize: 17,
    color: '#244B43',
  },
  terms: {
    textAlign: 'center',
    color: '#4C5C55',
    fontSize: 14,
    marginTop: 12,
    marginBottom: 20,
  },
  bold: {
    fontWeight: '700',
  },
  signUpButton: {
    height: 58,
    backgroundColor: '#5ACBA5',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 35,
  },
  signUpText: {
    fontSize: 23,
    fontWeight: '700',
    color: '#183F3B',
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },
  loginText: {
    color: '#49635A',
    fontSize: 14,
  },
  loginLink: {
    color: '#5598FF',
    fontSize: 14,
  },
});
