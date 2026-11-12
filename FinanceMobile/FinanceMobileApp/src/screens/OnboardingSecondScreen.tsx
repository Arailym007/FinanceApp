import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

type Props = {
  onNext?: () => void;
  onBack?: () => void;
};

export default function OnboardingSecondScreen({
  onNext,
  onBack,
}: Props) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <TouchableOpacity style={styles.skip} onPress={onNext}>
        <Text style={styles.skipText}>Өткізіп жіберу</Text>
      </TouchableOpacity>

      <View style={styles.top}>
        <Text style={styles.title}>
          Қаржылық мақсатыңызға бірге жетейік!
        </Text>
        <Text style={styles.subtitle}>
          Шығындарыңызды бақылаңыз, ақша жинаңыз
          және болашағыңызды жоспарлаңыз.
        </Text>
      </View>

      <View style={styles.illustration}>
        <View style={styles.circle}>
          <Text style={styles.emoji}>📱</Text>
        </View>

        <View style={styles.money}>
          <Text style={styles.moneyText}>₸</Text>
        </View>

        <View style={styles.chart}>
          <Text style={styles.chartText}>↗</Text>
        </View>
      </View>

      <View style={styles.bottom}>
        <View style={styles.dots}>
          <View style={styles.dot} />
          <View style={styles.activeDot} />
        </View>

        <TouchableOpacity style={styles.button} onPress={onNext}>
          <Text style={styles.buttonText}>Бастау</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backText}>Артқа қайту</Text>
        </TouchableOpacity>

        <Text style={styles.page}>2 / 2</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#5BCDA5',
    paddingHorizontal: 25,
    paddingTop: 55,
    paddingBottom: 30,
  },
  skip: {
    alignSelf: 'flex-end',
    padding: 10,
  },
  skipText: {
    color: '#174B49',
    fontSize: 14,
    fontWeight: '600',
  },
  top: {
    alignItems: 'center',
    marginTop: 35,
  },
  title: {
    color: '#174B49',
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 35,
  },
  subtitle: {
    color: '#245E54',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 23,
    marginTop: 15,
    paddingHorizontal: 8,
  },
  illustration: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: '#E9F9E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 105,
  },
  money: {
    position: 'absolute',
    top: '27%',
    left: '15%',
    width: 55,
    height: 55,
    borderRadius: 30,
    backgroundColor: '#F9D86A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  moneyText: {
    color: '#9B7621',
    fontSize: 25,
    fontWeight: 'bold',
  },
  chart: {
    position: 'absolute',
    bottom: '24%',
    right: '12%',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartText: {
    color: '#5BCDA5',
    fontSize: 42,
    fontWeight: 'bold',
  },
  bottom: {
    alignItems: 'center',
  },
  dots: {
    flexDirection: 'row',
    gap: 9,
    marginBottom: 25,
  },
  activeDot: {
    width: 22,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#174B49',
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#D9F4E8',
  },
  button: {
    width: '100%',
    height: 55,
    backgroundColor: '#F5FFF7',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#174B49',
    fontSize: 17,
    fontWeight: 'bold',
  },
  backText: {
    color: '#174B49',
    fontSize: 14,
    marginTop: 16,
  },
  page: {
    color: '#245E54',
    marginTop: 10,
    fontSize: 12,
  },
});