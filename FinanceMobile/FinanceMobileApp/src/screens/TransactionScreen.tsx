import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const GREEN = '#5BCBA5';
const LIGHT = '#F3FFF4';
const DARK = '#183A38';
const BLUE = '#3478FF';

type TransactionItem = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  date: string;
  category: string;
  amount: string;
  income?: boolean;
};

const transactions: {
  month: string;
  items: TransactionItem[];
}[] = [
  {
    month: 'Сәуір',
    items: [
      {
        icon: 'cash-outline',
        title: 'Жалақы',
        date: '18:27 – 30 сәуір',
        category: 'Ай сайын',
        amount: '₸4 000,00',
        income: true,
      },
      {
        icon: 'cart-outline',
        title: 'Азық-түлік',
        date: '17:00 – 24 сәуір',
        category: 'Азық-түлік',
        amount: '−₸100,00',
      },
      {
        icon: 'home-outline',
        title: 'Пәтерақы',
        date: '8:30 – 15 сәуір',
        category: 'Жалдау',
        amount: '−₸674,40',
      },
      {
        icon: 'bus-outline',
        title: 'Көлік',
        date: '9:30 – 08 сәуір',
        category: 'Жанармай',
        amount: '−₸4,13',
      },
    ],
  },
  {
    month: 'Наурыз',
    items: [
      {
        icon: 'restaurant-outline',
        title: 'Тамақ',
        date: '19:30 – 31 наурыз',
        category: 'Кешкі ас',
        amount: '−₸70,40',
      },
    ],
  },
];

export default function TransactionScreen({
  onBack,
  onHome,
  onAnalysis,
  onTransfer,
  onCards,
  onProfile,
}: {
  onBack?: () => void;
  onHome?: () => void;
  onAnalysis?: () => void;
  onTransfer?: () => void;
  onCards?: () => void;
  onProfile?: () => void;
}) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.top}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack}>
            <Ionicons name="arrow-back" size={25} color={LIGHT} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Транзакциялар</Text>

          <TouchableOpacity>
            <Ionicons
              name="notifications-outline"
              size={24}
              color={DARK}
              style={styles.bell}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Жалпы баланс</Text>
          <Text style={styles.balance}>₸7 783,00</Text>
        </View>

        <View style={styles.summary}>
          <View style={styles.summaryItem}>
            <Text style={styles.smallLabel}>↗ Жалпы баланс</Text>
            <Text style={styles.income}>₸7 783,00</Text>
          </View>

          <View style={styles.separator} />

          <View style={styles.summaryItem}>
            <Text style={styles.smallLabel}>↘ Жалпы шығын</Text>
            <Text style={styles.expense}>−₸1 187,40</Text>
          </View>
        </View>

        <View style={styles.progress}>
          <View style={styles.progressGreen}>
            <Text style={styles.progressText}>30%</Text>
          </View>
          <Text style={styles.budget}>₸20 000,00</Text>
        </View>

        <Text style={styles.good}>
          ☑ Шығындарыңыздың 30%-ы жұмсалды. Жақсы!
        </Text>
      </View>

      <ScrollView
        style={styles.listContainer}
        showsVerticalScrollIndicator={false}
      >
        {transactions.map((group) => (
          <View key={group.month}>
            <Text style={styles.month}>{group.month}</Text>

            {group.items.map((item, index) => (
              <View
                key={`${group.month}-${index}`}
                style={styles.transaction}
              >
                <View
                  style={[
                    styles.iconBox,
                    item.income ? styles.incomeIcon : styles.expenseIcon,
                  ]}
                >
                  <Ionicons
                    name={item.icon}
                    size={24}
                    color="#FFFFFF"
                  />
                </View>

                <View style={styles.transactionInfo}>
                  <Text style={styles.transactionTitle}>
                    {item.title}
                  </Text>
                  <Text style={styles.date}>{item.date}</Text>
                </View>

                <View style={styles.verticalLine} />

                <Text style={styles.category}>{item.category}</Text>

                <View style={styles.verticalLine} />

                <Text
                  style={[
                    styles.amount,
                    item.income ? styles.income : styles.expense,
                  ]}
                >
                  {item.amount}
                </Text>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>

      <View style={styles.bottomNav}>
        <NavButton icon="home-outline" onPress={onHome} />
        <NavButton icon="analytics-outline" onPress={onAnalysis} />
        <NavButton
          icon="swap-horizontal-outline"
          active
          onPress={onTransfer}
        />
        <NavButton icon="layers-outline" onPress={onCards} />
        <NavButton icon="person-outline" onPress={onProfile} />
      </View>
    </SafeAreaView>
  );
}

function NavButton({
  icon,
  active,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  active?: boolean;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.navButton, active && styles.activeNav]}
    >
      <Ionicons name={icon} size={25} color={DARK} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: GREEN,
  },
  top: {
    backgroundColor: GREEN,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 18,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  headerTitle: {
    color: DARK,
    fontSize: 18,
    fontWeight: '700',
  },
  bell: {
    backgroundColor: LIGHT,
    borderRadius: 20,
    padding: 7,
  },
  balanceCard: {
    backgroundColor: LIGHT,
    borderRadius: 14,
    padding: 15,
    alignItems: 'center',
    marginBottom: 12,
  },
  balanceLabel: {
    color: DARK,
    fontSize: 13,
    marginBottom: 5,
  },
  balance: {
    color: DARK,
    fontSize: 22,
    fontWeight: '800',
  },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  summaryItem: {
    flex: 1,
  },
  smallLabel: {
    color: DARK,
    fontSize: 11,
    marginBottom: 4,
  },
  income: {
    color: LIGHT,
    fontWeight: '800',
  },
  expense: {
    color: BLUE,
    fontWeight: '800',
  },
  separator: {
    width: 1,
    height: 35,
    backgroundColor: LIGHT,
    marginHorizontal: 12,
  },
  progress: {
    height: 23,
    backgroundColor: LIGHT,
    borderRadius: 20,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressGreen: {
    width: '30%',
    height: '100%',
    backgroundColor: DARK,
    borderRadius: 20,
    justifyContent: 'center',
    paddingLeft: 15,
  },
  progressText: {
    color: LIGHT,
    fontSize: 10,
  },
  budget: {
    color: DARK,
    fontSize: 11,
    fontWeight: '700',
    marginRight: 12,
  },
  good: {
    color: DARK,
    fontSize: 12,
    marginTop: 10,
  },
  listContainer: {
    flex: 1,
    backgroundColor: LIGHT,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    paddingHorizontal: 20,
    paddingTop: 22,
  },
  month: {
    color: DARK,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 14,
    marginTop: 5,
  },
  transaction: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 17,
  },
  iconBox: {
    width: 43,
    height: 43,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  incomeIcon: {
    backgroundColor: '#7BB7FF',
  },
  expenseIcon: {
    backgroundColor: BLUE,
  },
  transactionInfo: {
    flex: 1.3,
  },
  transactionTitle: {
    color: DARK,
    fontSize: 12,
    fontWeight: '700',
  },
  date: {
    color: BLUE,
    fontSize: 9,
    marginTop: 4,
  },
  verticalLine: {
    width: 1,
    height: 27,
    backgroundColor: GREEN,
    marginHorizontal: 7,
  },
  category: {
    color: DARK,
    fontSize: 10,
    flex: 0.8,
    textAlign: 'center',
  },
  amount: {
    fontSize: 11,
    minWidth: 62,
    textAlign: 'right',
  },
  bottomNav: {
    height: 75,
    backgroundColor: '#E2F5E3',
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 10,
  },
  navButton: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  activeNav: {
    backgroundColor: GREEN,
  },
});