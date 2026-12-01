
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

export default function NotificationScreen({ onBack }: Props) {
  const notifications = [
    {
      icon: '💰',
      title: 'Төлем қабылданды',
      description: 'Сіздің шотыңызға ₸ 25 000 түсті.',
      time: 'Бүгін, 10:30',
      color: '#E0F8EC',
    },
    {
      icon: '💳',
      title: 'Төлем жасалды',
      description: 'Сіз ₸ 8 500 сомасына төлем жасадыңыз.',
      time: 'Бүгін, 09:15',
      color: '#FFF0E8',
    },
    {
      icon: '📊',
      title: 'Апталық есеп дайын',
      description: 'Осы аптадағы қаржы нәтижелеріңізді қараңыз.',
      time: 'Кеше, 18:00',
      color: '#E8F0FF',
    },
    {
      icon: '🔒',
      title: 'Қауіпсіздік ескертуі',
      description: 'Аккаунтыңыздың қауіпсіздігі тексерілді.',
      time: 'Кеше, 12:20',
      color: '#F2E8FF',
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

        <Text style={styles.headerTitle}>
          Хабарландырулар
        </Text>

        <View style={styles.headerSpace} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.sectionTitle}>Бүгін</Text>

        {notifications.slice(0, 2).map((item, index) => (
          <View style={styles.notificationCard} key={index}>
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: item.color },
              ]}
            >
              <Text style={styles.icon}>{item.icon}</Text>
            </View>

            <View style={styles.notificationInfo}>
              <Text style={styles.notificationTitle}>
                {item.title}
              </Text>

              <Text style={styles.notificationDescription}>
                {item.description}
              </Text>

              <Text style={styles.notificationTime}>
                {item.time}
              </Text>
            </View>

            <View style={styles.unreadDot} />
          </View>
        ))}

        <Text style={styles.sectionTitle}>Кеше</Text>

        {notifications.slice(2).map((item, index) => (
          <View style={styles.notificationCard} key={index}>
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: item.color },
              ]}
            >
              <Text style={styles.icon}>{item.icon}</Text>
            </View>

            <View style={styles.notificationInfo}>
              <Text style={styles.notificationTitle}>
                {item.title}
              </Text>

              <Text style={styles.notificationDescription}>
                {item.description}
              </Text>

              <Text style={styles.notificationTime}>
                {item.time}
              </Text>
            </View>
          </View>
        ))}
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
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#222222',
    marginTop: 12,
    marginBottom: 16,
  },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },
  iconContainer: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 22,
  },
  notificationInfo: {
    flex: 1,
    marginLeft: 12,
  },
  notificationTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222222',
  },
  notificationDescription: {
    fontSize: 12,
    color: '#777777',
    lineHeight: 18,
    marginTop: 6,
  },
  notificationTime: {
    fontSize: 11,
    color: '#AAAAAA',
    marginTop: 8,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#5ACBA5',
    marginLeft: 8,
    marginTop: 4,
  },
});
