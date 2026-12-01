
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

type Props = {
  onBack?: () => void;
  onContinue?: () => void;
};

export default function ForgotPasswordScreen({
  onBack,
  onContinue,
}: Props) {
  const [email, setEmail] = useState('');

  const handleContinue = () => {
    if (!email.trim()) {
      Alert.alert('Ескерту', 'Электрондық поштаңызды енгізіңіз');
      return;
    }

    Alert.alert(
      'Растау',
      'Электрондық поштаңызға растау коды жіберіледі',
      [
        { text: 'Болдырмау', style: 'cancel' },
        {
          text: 'Жалғастыру',
          onPress: () => onContinue?.(),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <View style={styles.iconCircle}>
            <Text style={styles.icon}>🔐</Text>
          </View>

          <Text style={styles.title}>Құпиясөзді ұмыттыңыз ба?</Text>

          <Text style={styles.description}>
            Уайымдамаңыз! Аккаунтыңызға тіркелген электрондық
            поштаңызды енгізіңіз. Құпиясөзді қалпына келтіру
            нұсқаулығын жібереміз.
          </Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Электрондық пошта</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="Электрондық поштаңызды енгізіңіз"
              placeholderTextColor="#8AA99F"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={handleContinue}
          >
            <Text style={styles.buttonText}>Жалғастыру</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onBack} style={styles.backLink}>
            <Text style={styles.backLinkText}>Кіру бетіне қайту</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#5ACBA5',
  },
  keyboard: {
    flex: 1,
  },
  backButton: {
    marginTop: 12,
    marginLeft: 22,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#E8FFF1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: {
    fontSize: 32,
    color: '#183F3B',
    lineHeight: 35,
  },
  content: {
    flex: 1,
    backgroundColor: '#F3FFF3',
    marginTop: 35,
    borderTopLeftRadius: 75,
    borderTopRightRadius: 75,
    paddingHorizontal: 28,
    paddingTop: 45,
  },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#DDF5E4',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
  },
  icon: {
    fontSize: 38,
  },
  title: {
    fontSize: 27,
    fontWeight: '700',
    color: '#183F3B',
    textAlign: 'center',
    marginBottom: 15,
  },
  description: {
    fontSize: 15,
    color: '#61736A',
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 35,
  },
  inputGroup: {
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#343B38',
    marginLeft: 12,
    marginBottom: 9,
  },
  input: {
    height: 56,
    backgroundColor: '#E2F5E3',
    borderRadius: 28,
    paddingHorizontal: 22,
    fontSize: 15,
    color: '#244B43',
  },
  button: {
    height: 58,
    backgroundColor: '#5ACBA5',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  buttonText: {
    fontSize: 19,
    fontWeight: '700',
    color: '#183F3B',
  },
  backLink: {
    alignItems: 'center',
    marginTop: 25,
  },
  backLinkText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#5598FF',
  },
});
