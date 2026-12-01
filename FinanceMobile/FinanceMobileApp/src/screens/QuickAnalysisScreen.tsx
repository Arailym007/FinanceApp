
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

export default function QuickAnalysisScreen({ onBack }: Props) {
  const categories = [
    { name: 'Тамақ', amount: '₸ 25 000', percent: 70, color: '#5ACBA5' },
    { name: 'Көлік', amount: '₸ 15 000', percent: 45, color: '#F5B97B' },
    { name: 'Сауда', amount: '₸ 12 000', percent: 35, color: '#8EABF5' },
    { name: 'Басқа', amount: '₸ 13 500', percent: 25, color: '#D7A5E8' },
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

        <Text style={styles.headerTitle}>
          Қаржылық талдау
        </Text>

        <View style={styles.headerSpace} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.periodButton}>
          <Text style={styles.periodText}>
            Осы ай  ▼
          </Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>
            Айлық қорытынды
          </Text>

          <Text style={styles.summaryAmount}>
            ₸ 114 500
          </Text>

          <Text style={styles.summarySubtitle}>
            Осы айдағы жалпы шығын
          </Text>

          <View style={styles.summaryDivider} />

          <View style={styles.summaryRow}>
            <View>
              <Text style={styles.smallLabel}>Кіріс</Text>
              <Text style={styles.incomeAmount}>₸ 180 000</Text>
            </View>

            <View>
              <Text style={styles.smallLabel}>Қалған ақша</Text>
              <Text style={styles.remainingAmount}>₸ 65 500</Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Шығындар санаты
          </Text>
        </View>

        {categories.map((item, index) => (
          <View style={styles.categoryCard} key={index}>
            <View style={styles.categoryTop}>
              <Text style={styles.categoryName}>
                {item.name}
              </Text>

              <Text style={styles.categoryAmount}>
                {item.amount}
              </Text>
            </View>

            <View style={styles.progressBackground}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${item.percent}%`,
                    backgroundColor: item.color,
                  },
                ]}
              />
            </View>
          </View>
        ))}

        <View style={styles.adviceCard}>
          <Text style={styles.adviceTitle}>
            💡 Қаржылық ұсыныс
          </Text>

          <Text style={styles.adviceText}>
            Шығындарыңызды бақылап, қажетсіз сатып алуларды
            азайту арқылы көбірек ақша жинай аласыз.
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
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 30,
  },
  periodButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 18,
  },
  periodText: {
    fontSize: 13,
    color: '#555555',
    fontWeight: '600',
  },
  summaryCard: {
    backgroundColor: '#5ACBA5',
    borderRadius: 24,
    padding: 22,
  },
  summaryTitle: {
    fontSize: 14,
    color: '#EFFFF8',
  },
  summaryAmount: {
    fontSize: 30,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 12,
  },
  summarySubtitle: {
    fontSize: 12,
    color: '#EFFFF8',
    marginTop: 8,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#A5E7D0',
    marginVertical: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  smallLabel: {
    fontSize: 12,
    color: '#EFFFF8',
    marginBottom: 6,
  },
  incomeAmount: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  remainingAmount: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  sectionHeader: {
    marginTop: 28,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222222',
  },
  categoryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  categoryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
  },
  categoryAmount: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555555',
  },
  progressBackground: {
    height: 8,
    backgroundColor: '#F0F0F0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: 8,
    borderRadius: 4,
  },
  adviceCard: {
    backgroundColor: '#E3F8ED',
    borderRadius: 18,
    padding: 18,
    marginTop: 14,
  },
  adviceTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#328F70',
    marginBottom: 8,
  },
  adviceText: {
    fontSize: 13,
    color: '#52806E',
    lineHeight: 20,
  },
});
