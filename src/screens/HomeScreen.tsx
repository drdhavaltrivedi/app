import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Colors, Spacing, BorderRadius, Shadow } from '../constants';
import { MoodSelector } from '../components/MoodSelector';
import { StreakCard } from '../components/StreakCard';
import { SessionCard } from '../components/SessionCard';
import { JourneyBadge } from '../components/JourneyBadge';
import { sessions } from '../data/sessions';
import { JourneyType, MoodType } from '../types';

interface HomeScreenProps {
  journey: JourneyType;
  userName?: string;
}

const quickAccess = [
  { emoji: '🌬️', label: 'Breathe', color: Colors.skyBlueLight, textColor: Colors.skyBlueDark },
  { emoji: '🧘', label: 'Meditate', color: Colors.lavenderLight, textColor: Colors.lavenderDark },
  { emoji: '🥗', label: 'Nutrition', color: Colors.peachLight, textColor: Colors.peachDark },
  { emoji: '📖', label: 'Journal', color: '#E8F8EC', textColor: Colors.success },
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  journey,
  userName = 'Beautiful',
}) => {
  const [selectedMood, setSelectedMood] = useState<MoodType | undefined>(undefined);
  const [moodChecked, setMoodChecked] = useState(false);

  const greetingHour = new Date().getHours();
  const greeting =
    greetingHour < 12 ? 'Good morning' : greetingHour < 17 ? 'Good afternoon' : 'Good evening';

  const journeySessions = sessions.filter((s) => s.journey === journey);
  const todaySession = journeySessions[0];

  const handleMoodSelect = (mood: MoodType) => {
    setSelectedMood(mood);
    setMoodChecked(true);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{greeting},</Text>
            <Text style={styles.userName}>{userName} 💕</Text>
          </View>
          <TouchableOpacity style={styles.notifButton}>
            <Text style={styles.notifEmoji}>🔔</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.journeyTag}>
          <JourneyBadge journey={journey} size="sm" />
        </View>

        <View style={styles.moodCard}>
          {!moodChecked ? (
            <MoodSelector onSelect={handleMoodSelect} />
          ) : (
            <View style={styles.moodChecked}>
              <Text style={styles.moodCheckedEmoji}>
                {selectedMood === 'great' ? '🌟' : selectedMood === 'good' ? '😊' : selectedMood === 'okay' ? '😌' : selectedMood === 'tired' ? '😴' : '😮‍💨'}
              </Text>
              <View>
                <Text style={styles.moodCheckedTitle}>Mood logged ✓</Text>
                <Text style={styles.moodCheckedSub}>
                  Feeling {selectedMood} today — let's find the perfect session for you
                </Text>
              </View>
            </View>
          )}
        </View>

        {todaySession && (
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Today's Recommended Session</Text>
            <SessionCard
              session={todaySession}
              onPress={() => {}}
              onAddToPlan={() => {}}
              compact={false}
            />
          </View>
        )}

        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Quick Access</Text>
          <View style={styles.quickGrid}>
            {quickAccess.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.quickItem, { backgroundColor: item.color }]}
                activeOpacity={0.8}
              >
                <Text style={styles.quickEmoji}>{item.emoji}</Text>
                <Text style={[styles.quickLabel, { color: item.textColor }]}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.sectionContainer}>
          <StreakCard
            streakDays={14}
            totalMinutes={840}
            daysLogged={14}
            weeklyGoal={4}
          />
        </View>

        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Continue Your Journey</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          {journeySessions.slice(1, 3).map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              onPress={() => {}}
              onAddToPlan={() => {}}
              compact={false}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.backgroundGradientStart,
  },
  scroll: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  greeting: {
    fontSize: 15,
    color: Colors.textSecondary,
    fontWeight: '400',
  },
  userName: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  notifButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.sm,
  },
  notifEmoji: {
    fontSize: 20,
  },
  journeyTag: {
    marginBottom: Spacing.lg,
  },
  moodCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.base,
    marginBottom: Spacing.xl,
    ...Shadow.md,
  },
  moodChecked: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  moodCheckedEmoji: {
    fontSize: 36,
  },
  moodCheckedTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.success,
    marginBottom: 2,
  },
  moodCheckedSub: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
    maxWidth: 220,
  },
  sectionContainer: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  seeAll: {
    fontSize: 14,
    color: Colors.lavenderDark,
    fontWeight: '600',
  },
  quickGrid: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  quickItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    gap: Spacing.xs,
  },
  quickEmoji: {
    fontSize: 26,
  },
  quickLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
});
