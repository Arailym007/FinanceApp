
import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const GREEN = '#5BCBA5';
const DARK = '#183A38';

export type TabName =
  | 'Home'
  | 'Analysis'
  | 'Transaction'
  | 'Cards'
  | 'Profile';

type Props = {
  activeTab: TabName;
  onNavigate: (tab: TabName) => void;
};

const tabs: {
  name: TabName;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  {
    name: 'Home',
    icon: 'home-outline',
  },
  {
    name: 'Analysis',
    icon: 'analytics-outline',
  },
  {
    name: 'Transaction',
    icon: 'swap-horizontal-outline',
  },
  {
    name: 'Cards',
    icon: 'layers-outline',
  },
  {
    name: 'Profile',
    icon: 'person-outline',
  },
];

export default function BottomNavigation({
  activeTab,
  onNavigate,
}: Props) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const active = activeTab === tab.name;

        return (
          <TouchableOpacity
            key={tab.name}
            style={[
              styles.button,
              active && styles.activeButton,
            ]}
            onPress={() => onNavigate(tab.name)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={tab.icon}
              size={25}
              color={DARK}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 75,
    backgroundColor: '#E2F5E3',
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 10,
  },

  button: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeButton: {
    backgroundColor: GREEN,
  },
});
