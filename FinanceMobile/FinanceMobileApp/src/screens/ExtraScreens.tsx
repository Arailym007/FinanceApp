
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';

const GREEN = '#5BCBA5';
const DARK = '#183A38';
const BG = '#F3FFF4';

// 1. ПРОФИЛЬ
export function ProfileScreen({ onHome }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Менің профилім</Text>

      <View style={styles.avatar}>
        <Text style={styles.avatarText}>👤</Text>
      </View>

      <Text style={styles.name}>FinWise қолданушысы</Text>
      <Text style={styles.email}>user@example.com</Text>

      <View style={styles.card}>
        <Text style={styles.item}>👤  Жеке ақпарат</Text>
        <Text style={styles.item}>🔒  Қауіпсіздік</Text>
        <Text style={styles.item}>🔔  Хабарландырулар</Text>
        <Text style={styles.item}>🌐  Тіл: Қазақша</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={onHome}
      >
        <Text style={styles.buttonText}>Басты бетке қайту</Text>
      </TouchableOpacity>
    </View>
  );
}

// 2. МЕНІҢ КАРТАЛАРЫМ
export function CardsScreen({ onHome }: any) {
  const [cards, setCards] = useState([
    '**** **** **** 2456',
  ]);

  const addCard = () => {
    setCards((old) => [
      ...old,
      '**** **** **** ' +
        Math.floor(1000 + Math.random() * 9000),
    ]);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.heading}>Менің карталарым</Text>

      {cards.map((card, index) => (
        <View style={styles.bankCard} key={index}>
          <Text style={styles.bankName}>FinWise</Text>
          <Text style={styles.cardNumber}>{card}</Text>
          <Text style={styles.cardBottom}>KZ • VISA</Text>
        </View>
      ))}

      <TouchableOpacity
        style={styles.button}
        onPress={addCard}
      >
        <Text style={styles.buttonText}>+ Карта қосу</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={onHome}
      >
        <Text style={styles.secondaryText}>
          Басты бетке қайту
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// 3. АҚША АУДАРУ
export function TransferScreen({ onHome }: any) {
  const [amount, setAmount] = useState('65500');
  const [recipient, setRecipient] = useState('');

  const transfer = () => {
    if (!recipient.trim() || !amount.trim()) {
      Alert.alert(
        'Ақпарат жетіспейді',
        'Алушының аты мен соманы енгізіңіз.'
      );
      return;
    }

    Alert.alert(
      'Аудару',
      `${amount} ₸ сомасын ${recipient} алушысына аудару керек пе?`,
      [
        { text: 'Болдырмау', style: 'cancel' },
        {
          text: 'Растау',
          onPress: () =>
            Alert.alert(
              'Демо',
              'Бұл оқу жобасы. Нақты ақша аударылмайды.'
            ),
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.heading}>Ақша аудару</Text>

      <View style={styles.balanceCard}>
        <Text style={styles.muted}>Шығыс</Text>
        <Text style={styles.balance}>₸ 65 500</Text>
      </View>

      <Text style={styles.label}>Алушының аты</Text>
      <TextInput
        style={styles.input}
        placeholder="Аты-жөнін енгізіңіз"
        value={recipient}
        onChangeText={setRecipient}
      />

      <Text style={styles.label}>Аударым сомасы</Text>
      <TextInput
        style={styles.input}
        placeholder="Соманы енгізіңіз"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={transfer}
      >
        <Text style={styles.buttonText}>Аудару</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={onHome}
      >
        <Text style={styles.secondaryText}>
          Басты бетке қайту
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
    padding: 24,
  },
  content: {
    paddingBottom: 35,
  },
  heading: {
    fontSize: 27,
    fontWeight: '800',
    color: DARK,
    textAlign: 'center',
    marginTop: 35,
    marginBottom: 25,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#DDF7E9',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 48,
  },
  name: {
    color: DARK,
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 15,
  },
  email: {
    color: '#78918A',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 25,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 18,
    marginBottom: 25,
  },
  item: {
    color: DARK,
    fontSize: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF3EF',
  },
  bankCard: {
    backgroundColor: '#2D8E78',
    borderRadius: 20,
    padding: 25,
    height: 180,
    marginBottom: 18,
    justifyContent: 'space-between',
  },
  bankName: {
    color: 'white',
    fontSize: 20,
    fontWeight: '800',
  },
  cardNumber: {
    color: 'white',
    fontSize: 19,
    letterSpacing: 2,
  },
  cardBottom: {
    color: '#DDF7E9',
    fontSize: 14,
  },
  balanceCard: {
    backgroundColor: 'white',
    padding: 22,
    borderRadius: 18,
    marginBottom: 25,
  },
  muted: {
    color: '#78918A',
    fontSize: 15,
  },
  balance: {
    color: DARK,
    fontSize: 30,
    fontWeight: '800',
    marginTop: 12,
  },
  label: {
    color: DARK,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 55,
    fontSize: 16,
    marginBottom: 20,
    color: DARK,
  },
  button: {
    backgroundColor: GREEN,
    height: 55,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: DARK,
    fontSize: 16,
    fontWeight: '800',
  },
  secondaryButton: {
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  secondaryText: {
    color: DARK,
    fontSize: 15,
    fontWeight: '600',
  },
});
