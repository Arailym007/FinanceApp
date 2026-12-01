
import React, { useState } from 'react';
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

type Period = 'Daily' | 'Weekly' | 'Monthly' | 'Yearly';

const analysisData = {
  Daily: {
    labels: ['Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб', 'Жс'],
    incomeBars: [4, 1, 7, 1, 10, 2, 4],
    expenseBars: [7, 3, 3, 5, 8, 1, 6],
    income: '₸4 120,00',
    expense: '₸1 187,40',
  },
  Weekly: {
    labels: ['1-апта', '2-апта', '3-апта', '4-апта'],
    incomeBars: [5, 4, 3, 4],
    expenseBars: [10, 3, 7, 5],
    income: '₸11 420,00',
    expense: '₸20 000,20',
  },
  Monthly: {
    labels: ['Қаң', 'Ақп', 'Нау', 'Сәу', 'Мам', 'Мау'],
    incomeBars: [5, 12, 10, 2, 12, 3],
    expenseBars: [10, 5, 15, 5, 5, 1],
    income: '₸47 200,00',
    expense: '₸35 510,20',
  },
  Yearly: {
    labels: ['2019', '2020', '2021', '2022', '2023'],
    incomeBars: [8, 9, 9, 6, 9],
    expenseBars: [6, 7, 10, 5, 6],
    income: '₸430 560,00',
    expense: '₸320 300,00',
  },
};

export default function AnalysisScreen({
  onBack,
  onHome,
  onTransaction,
  onCards,
  onProfile,
}: {
  onBack?: () => void;
  onHome?: () => void;
  onTransaction?: () => void;
  onCards?: () => void;
  onProfile?: () => void;
}) {
  const [period, setPeriod] = useState<Period>('Daily');
  const data = analysisData[period];

  const periods: Period[] = ['Daily', 'Weekly', 'Monthly', 'Yearly'];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.top}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack}>
            <Ionicons name="arrow-back" size={25} color={LIGHT} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Талдау</Text>

          <TouchableOpacity>
            <Ionicons
              name="notifications-outline"
              size={24}
              color={DARK}
              style={styles.bell}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.summary}>
          <View style={styles.summaryItem}>
            <Text style={styles.smallLabel}>↗ Жалпы баланс</Text>
            <Text style={styles.incomeTop}>₸7 783,00</Text>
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
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.periods}>
          {periods.map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => setPeriod(item)}
              style={[
                styles.periodButton,
                period === item && styles.selectedPeriod,
              ]}
            >
              <Text
                style={[
                  styles.periodText,
                  period === item && styles.selectedPeriodText,
                ]}
              >
                {item === 'Daily'
                  ? 'Күн'
                  : item === 'Weekly'
                  ? 'Апта'
                  : item === 'Monthly'
                  ? 'Ай'
                  : 'Жыл'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Кіріс пен шығыс</Text>
            <View style={styles.chartIcons}>
              <TouchableOpacity style={styles.chartIcon}>
                <Ionicons name="search-outline" size={19} color={DARK} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.chartIcon}>
                <Ionicons name="calendar-outline" size={19} color={DARK} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.chart}>
            <View style={styles.chartLines}>
              <Text style={styles.axisLabel}>15k</Text>
              <Text style={styles.axisLabel}>10k</Text>
              <Text style={styles.axisLabel}>5k</Text>
              <Text style={styles.axisLabel}>1k</Text>
            </View>

            <View style={styles.barsArea}>
              {data.labels.map((label, index) => (
                <View key={label} style={styles.barGroup}>
                  <View style={styles.barPair}>
                    <View
                      style={[
                        styles.bar,
                        styles.incomeBar,
                        { height: data.incomeBars[index] * 8 },
                      ]}
                    />
                    <View
                      style={[
                        styles.bar,
                        styles.expenseBar,
                        { height: data.expenseBars[index] * 8 },
                      ]}
                    />
                  </View>
                  <Text style={styles.barLabel}>{label}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.totals}>
          <View style={styles.totalItem}>
            <Ionicons name="arrow-up-circle-outline" size={28} color={GREEN} />
            <Text style={styles.totalLabel}>Кіріс</Text>
            <Text style={styles.totalAmount}>{data.income}</Text>
          </View>

          <View style={styles.totalItem}>
            <Ionicons name="arrow-down-circle-outline" size={28} color={BLUE} />
            <Text style={styles.totalLabel}>Шығыс</Text>
            <Text style={styles.expenseTotal}>{data.expense}</Text>
          </View>
        </View>

        <Text style={styles.targets}>Менің мақсаттарым</Text>
        <View style={styles.targetCard}>
          <Ionicons name="flag-outline" size={25} color={DARK} />
          <Text style={styles.targetText}>Қаржылық мақсаттарыңызды бақылаңыз</Text>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        <NavButton icon="home-outline" onPress={onHome} />
        <NavButton icon="analytics-outline" active />
        <NavButton
          icon="swap-horizontal-outline"
          onPress={onTransaction}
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
    marginBottom: 22,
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
    fontSize: 12,
    marginBottom: 5,
  },
  incomeTop: {
    color: LIGHT,
    fontSize: 22,
    fontWeight: '800',
  },
  expense: {
    color: BLUE,
    fontSize: 22,
    fontWeight: '800',
  },
  separator: {
    width: 1,
    height: 40,
    backgroundColor: LIGHT,
    marginHorizontal: 12,
  },
  progress: {
    height: 24,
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
    fontSize: 11,
  },
  budget: {
    color: DARK,
    fontSize: 12,
    fontWeight: '700',
    marginRight: 12,
  },
  good: {
    color: DARK,
    fontSize: 12,
    marginTop: 10,
  },
  content: {
    flex: 1,
    backgroundColor: LIGHT,
    borderTopLeftRadius: 38,
    borderTopRightRadius: 38,
    paddingHorizontal: 20,
    paddingTop: 25,
  },
  periods: {
    backgroundColor: '#E2F5E3',
    borderRadius: 22,
    flexDirection: 'row',
    padding: 5,
    marginBottom: 25,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 13,
    alignItems: 'center',
    borderRadius: 18,
  },
  selectedPeriod: {
    backgroundColor: GREEN,
  },
  periodText: {
    color: DARK,
    fontSize: 12,
  },
  selectedPeriodText: {
    fontWeight: '700',
  },
  chartCard: {
    backgroundColor: '#E2F5E3',
    borderRadius: 30,
    padding: 18,
    marginBottom: 25,
  },
  chartHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  chartTitle: {
    color: DARK,
    fontSize: 15,
    fontWeight: '700',
  },
  chartIcons: {
    flexDirection: 'row',
    gap: 8,
  },
  chartIcon: {
    width: 34,
    height: 34,
    backgroundColor: GREEN,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chart: {
    height: 180,
    flexDirection: 'row',
  },
  chartLines: {
    height: 145,
    justifyContent: 'space-between',
    marginRight: 8,
  },
  axisLabel: {
    color: '#7BB7FF',
    fontSize: 10,
  },
  barsArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    borderBottomWidth: 1,
    borderBottomColor: DARK,
  },
  barGroup: {
    flex: 1,
    alignItems: 'center',
  },
  barPair: {
    height: 145,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
  },
  bar: {
    width: 6,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  incomeBar: {
    backgroundColor: GREEN,
  },
  expenseBar: {
    backgroundColor: BLUE,
  },
  barLabel: {
    color: DARK,
    fontSize: 9,
    marginTop: 7,
  },
  totals: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  totalItem: {
    alignItems: 'center',
  },
  totalLabel: {
    color: DARK,
    fontSize: 15,
    marginTop: 5,
  },
  totalAmount: {
    color: DARK,
    fontSize: 18,
    fontWeight: '800',
    marginTop: 4,
  },
  expenseTotal: {
    color: BLUE,
    fontSize: 18,
    fontWeight: '800',
    marginTop: 4,
  },
  targets: {
    color: DARK,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 15,
  },
  targetCard: {
    backgroundColor: '#E2F5E3',
    borderRadius: 25,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 25,
  },
  targetText: {
    color: DARK,
    fontSize: 13,
    flex: 1,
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
