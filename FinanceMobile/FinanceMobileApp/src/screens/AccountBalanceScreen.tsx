
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';

type Props = {
  onBack?: () => void;
};

export default function AccountBalanceScreen({ onBack }: Props) {
  const accounts = [
    {
      name: 'Негізгі шот',
      number: '**** 4582',
      balance: '₸ 180 000',
      icon: '💳',
      color: '#DDF8E9',
    },
    {
      name: 'Жинақ шоты',
      number: '**** 7821',
      balance: '₸ 50 000',
      icon: '🏦',
      color: '#E8F0FF',
    },
    {
      name: 'Қолма-қол ақша',
      number: 'Қолма-қол',
      balance: '₸ 15 500',
      icon: '💵',
      color: '#FFF0E8',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
        >
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Шот балансы</Text>

        <View style={styles.headerSpace} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>
            Барлық шоттардағы баланс
          </Text>

          <Text style={styles.totalAmount}>
            ₸ 245 500
          </Text>

          <Text style={styles.totalDescription}>
            Сіздің жалпы қаражатыңыз
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Менің шоттарым
          </Text>

          <TouchableOpacity>
            <Text style={styles.addText}>＋ Қосу</Text>
          </TouchableOpacity>
        </View>

        {accounts.map((account, index) => (
          <View style={styles.accountCard} key={index}>
            <View
              style={[
                styles.accountIcon,
                { backgroundColor: account.color },
              ]}
            >
              <Text style={styles.accountEmoji}>
                {account.icon}
              </Text>
            </View>

            <View style={styles.accountInfo}>
              <Text style={styles.accountName}>
                {account.name}
              </Text>

              <Text style={styles.accountNumber}>
                {account.number}
              </Text>
            </View>

            <Text style={styles.accountBalance}>
              {account.balance}
            </Text>
          </View>
        ))}

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            💡 Қаржылық кеңес
          </Text>

          <Text style={styles.infoText}>
            Ақшаңызды бірнеше шотқа бөліп сақтау
            қаржыңызды басқаруға көмектеседі.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3FFF3',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 20,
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
  headerTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#222222',
  },
  headerSpace: {
    width: 44,
  },
  totalCard: {
    marginHorizontal: 24,
    backgroundColor: '#5ACBA5',
    borderRadius: 24,
    padding: 24,
    marginBottom: 28,
  },
  totalLabel: {
    fontSize: 14,
    color: '#EFFFF8',
  },
  totalAmount: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 14,
  },
  totalDescription: {
    fontSize: 13,
    color: '#EFFFF8',
    marginTop: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222222',
  },
  addText: {
    fontSize: 14,
    color: '#5ACBA5',
    fontWeight: '600',
  },
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 24,
    marginBottom: 14,
    borderRadius: 18,
    padding: 16,
  },
  accountIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accountEmoji: {
    fontSize: 23,
  },
  accountInfo: {
    flex: 1,
    marginLeft: 12,
  },
  accountName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222222',
  },
  accountNumber: {
    fontSize: 12,
    color: '#999999',
    marginTop: 6,
  },
  accountBalance: {
    fontSize: 13,
    fontWeight: '700',
    color: '#222222',
  },
  infoCard: {
    backgroundColor: '#E3F8ED',
    marginHorizontal: 24,
    marginTop: 14,
    marginBottom: 30,
    borderRadius: 18,
    padding: 18,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#328F70',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#52806E',
    lineHeight: 20,
  },
});
