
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
  onNotification?: () => void;
  onBalance?: () => void;
  onAnalysis?: () => void;
};

export default function HomeScreen({
  onNotification,
  onBalance,
  onAnalysis,
}: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Қайырлы күн!</Text>
            <Text style={styles.userName}>Қош келдіңіз 👋</Text>
          </View>

          <TouchableOpacity
            style={styles.notificationButton}
            onPress={onNotification}
          >
            <Text style={styles.notificationIcon}>♧</Text>
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.balanceCard}
          onPress={onBalance}
          activeOpacity={0.9}
        >
          <Text style={styles.balanceLabel}>
            Жалпы баланс
          </Text>

          <Text style={styles.balanceAmount}>
            ₸ 245 500
          </Text>

          <View style={styles.balanceBottom}>
            <Text style={styles.balanceHint}>
              Барлық шоттарыңыз
            </Text>
            <Text style={styles.balanceArrow}>↗</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryIconIncome}>
              <Text style={styles.summaryIconText}>↓</Text>
            </View>

            <Text style={styles.summaryLabel}>Кіріс</Text>
            <Text style={styles.summaryAmount}>
              ₸ 180 000
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <View style={styles.summaryIconExpense}>
              <Text style={styles.summaryIconText}>↑</Text>
            </View>

            <Text style={styles.summaryLabel}>Шығыс</Text>
            <Text style={styles.summaryAmount}>
              ₸ 65 500
            </Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Жылдам әрекеттер
          </Text>
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.actionItem}
            onPress={onBalance}
          >
            <View style={styles.actionIcon}>
              <Text style={styles.actionEmoji}>💳</Text>
            </View>
            <Text style={styles.actionLabel}>Шоттар</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionItem}
            onPress={onAnalysis}
          >
            <View style={styles.actionIcon}>
              <Text style={styles.actionEmoji}>📊</Text>
            </View>
            <Text style={styles.actionLabel}>Талдау</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem}>
            <View style={styles.actionIcon}>
              <Text style={styles.actionEmoji}>💸</Text>
            </View>
            <Text style={styles.actionLabel}>Аудару</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem}>
            <View style={styles.actionIcon}>
              <Text style={styles.actionEmoji}>＋</Text>
            </View>
            <Text style={styles.actionLabel}>Қосу</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Соңғы операциялар
          </Text>

          <Text style={styles.seeAll}>Барлығы</Text>
        </View>

        <View style={styles.transactionCard}>
          <View style={styles.transactionIcon}>
            <Text style={styles.transactionEmoji}>🛒</Text>
          </View>

          <View style={styles.transactionInfo}>
            <Text style={styles.transactionName}>
              Супермаркет
            </Text>
            <Text style={styles.transactionDate}>
              Бүгін, 14:30
            </Text>
          </View>

          <Text style={styles.expenseAmount}>
            -₸ 8 500
          </Text>
        </View>

        <View style={styles.transactionCard}>
          <View style={styles.transactionIcon}>
            <Text style={styles.transactionEmoji}>💰</Text>
          </View>

          <View style={styles.transactionInfo}>
            <Text style={styles.transactionName}>
              Жалақы
            </Text>
            <Text style={styles.transactionDate}>
              Бүгін, 09:00
            </Text>
          </View>

          <Text style={styles.incomeAmount}>
            +₸ 180 000
          </Text>
        </View>

        <View style={styles.transactionCard}>
          <View style={styles.transactionIcon}>
            <Text style={styles.transactionEmoji}>☕</Text>
          </View>

          <View style={styles.transactionInfo}>
            <Text style={styles.transactionName}>
              Кофе
            </Text>
            <Text style={styles.transactionDate}>
              Кеше, 18:20
            </Text>
          </View>

          <Text style={styles.expenseAmount}>
            -₸ 1 500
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    marginBottom: 24,
  },
  greeting: {
    fontSize: 14,
    color: '#777777',
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#202020',
    marginTop: 5,
  },
  notificationButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationIcon: {
    fontSize: 24,
    color: '#222222',
  },
  notificationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F26B6B',
    position: 'absolute',
    top: 10,
    right: 10,
  },
  balanceCard: {
    marginHorizontal: 24,
    backgroundColor: '#5ACBA5',
    borderRadius: 24,
    padding: 24,
    marginBottom: 20,
  },
  balanceLabel: {
    fontSize: 14,
    color: '#EFFFF8',
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 12,
  },
  balanceBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
  },
  balanceHint: {
    fontSize: 13,
    color: '#EFFFF8',
  },
  balanceArrow: {
    fontSize: 24,
    color: '#FFFFFF',
  },
  summaryRow: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 14,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
  },
  summaryIconIncome: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#E0F8EC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryIconExpense: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#FFF0E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryIconText: {
    fontSize: 20,
    color: '#5ACBA5',
    fontWeight: '700',
  },
  summaryLabel: {
    fontSize: 13,
    color: '#777777',
    marginTop: 14,
  },
  summaryAmount: {
    fontSize: 17,
    fontWeight: '700',
    color: '#222222',
    marginTop: 6,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginTop: 28,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222222',
  },
  seeAll: {
    fontSize: 13,
    color: '#5ACBA5',
    fontWeight: '600',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  actionItem: {
    alignItems: 'center',
    width: '22%',
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionEmoji: {
    fontSize: 24,
  },
  actionLabel: {
    fontSize: 12,
    color: '#555555',
    marginTop: 8,
  },
  transactionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 24,
    marginBottom: 12,
    borderRadius: 16,
    padding: 14,
  },
  transactionIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#F3FFF3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  transactionEmoji: {
    fontSize: 21,
  },
  transactionInfo: {
    flex: 1,
    marginLeft: 12,
  },
  transactionName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222222',
  },
  transactionDate: {
    fontSize: 12,
    color: '#999999',
    marginTop: 5,
  },
  expenseAmount: {
    fontSize: 13,
    fontWeight: '600',
    color: '#E77767',
  },
  incomeAmount: {
    fontSize: 13,
    fontWeight: '600',
    color: '#5ACBA5',
  },
});
