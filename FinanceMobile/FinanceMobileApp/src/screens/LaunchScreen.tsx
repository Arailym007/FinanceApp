import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
} from 'react-native';

type Props = {
  onFinish?: () => void;
};

export default function LaunchScreen({ onFinish }: Props) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish?.();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
      />

      <View style={styles.logoContainer}>
        <View style={styles.chart}>
          <View style={styles.barSmall} />
          <View style={styles.barMedium} />
          <View style={styles.barLarge} />
          <View style={styles.barTall} />
        </View>

        <Text style={styles.logoText}>FinWise</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#5BCDA5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
  },
  chart: {
    height: 65,
    width: 75,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 5,
  },
  barSmall: {
    width: 9,
    height: 20,
    backgroundColor: '#174B49',
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  barMedium: {
    width: 9,
    height: 32,
    backgroundColor: '#174B49',
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  barLarge: {
    width: 9,
    height: 43,
    backgroundColor: '#174B49',
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  barTall: {
    width: 9,
    height: 55,
    backgroundColor: '#174B49',
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  logoText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 8,
  },
});