import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Colors, Spacing, BorderRadius, Shadow } from '../constants';
import { ProgressBar } from '../components/ProgressBar';
import { StreakCard } from '../components/StreakCard';
import { MoodSelector } from '../components/MoodSelector';
import { MoodType } from '../types';

const moodHistory = [
  { date: 'Mon', mood: 'great', emoji: '🌟' },
  { date: 'Tue', mood: 'good', emoji: '😊' },
  { date: 'Wed', mood: 'tired', emoji: '😴' },
  { date: 'Thu', mood: 'good', emoji: '😊' },
  { date: 'Fri', mood: 'great', emoji: '🌟' },
  { date: 'Sat', mood: 'okay', emoji: '😌' },
  { date: 'Sun', mood: 'good', emoji: '😊' },
];

export const ProgressScreen: React.FC = () => {
  const [journalText, setJournalText] = useState('');
  const [journalSaved, setJournalSaved] = useState(false);
  const [todayMood, setTodayMood] = useState<MoodType | undefined>();

  const handleSaveJournal = () => {
    if (journalText.trim()) {
      setJournalSaved(true);
      setTimeout(() => setJournalSaved(false), 3000);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>My Progress</Text>

        <StreakCard
          streakDays={14}
          totalMinutes={840}
          daysLogged={14}
          weeklyGoal={4}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Wellness Metrics</Text>
          <View style={styles.metricsCard}>
            <ProgressBar
              label="Flexibility"
              value={7}
              max={10}
              color={Colors.lavenderDark}
              emoji="🌿"
            />
            <ProgressBar
              label="Core Strength"
              value={5}
              max={10}
              color={Colors.peachDark}
              emoji="💪"
            />
            <ProgressBar
              label="Calmness"
              value={8}
              max={10}
              color={Colors.skyBlueDark}
              emoji="🕊️"
            />
            <ProgressBar
              label="Breathwork"
              value={6}
              max={10}
              color={Colors.success}
              emoji="🌬️"
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Stats Overview</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statEmoji}>⏱</Text>
              <Text style={styles.statValue}>14h</Text>
              <Text style={styles.statLabel}>Total practice</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statEmoji}>📅</Text>
              <Text style={styles.statValue}>14</Text>
              <Text style={styles.statLabel}>Days logged</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statEmoji}>🔥</Text>
              <Text style={styles.statValue}>14</Text>
              <Text style={styles.statLabel}>Day streak</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statEmoji}>🧘</Text>
              <Text style={styles.statValue}>38</Text>
              <Text style={styles.statLabel}>Sessions done</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Weekly Mood</Text>
          <View style={styles.moodHistoryCard}>
            <View style={styles.moodHistoryRow}>
              {moodHistory.map((entry, idx) => (
                <View key={idx} style={styles.moodHistoryItem}>
                  <Text style={styles.moodHistoryEmoji}>{entry.emoji}</Text>
                  <Text style={styles.moodHistoryDay}>{entry.date}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Log Today's Mood</Text>
          <View style={styles.moodLogCard}>
            <MoodSelector onSelect={setTodayMood} selected={todayMood} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Journal Entry</Text>
          <View style={styles.journalCard}>
            <Text style={styles.journalPrompt}>
              💭 Today's prompt: How did your body feel during practice today?
            </Text>
            <TextInput
              style={styles.journalInput}
              placeholder="Write your thoughts here..."
              placeholderTextColor={Colors.textMuted}
              value={journalText}
              onChangeText={setJournalText}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
            <TouchableOpacity
              style={[styles.saveButton, !journalText.trim() && styles.saveButtonDisabled]}
              onPress={handleSaveJournal}
              disabled={!journalText.trim()}
              activeOpacity={0.85}
            >
              <Text style={styles.saveButtonText}>
                {journalSaved ? '✓ Saved!' : 'Save Entry'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Monthly Activity</Text>
          <View style={styles.activityCard}>
            <View style={styles.activityGrid}>
              {Array.from({ length: 28 }).map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.activityDot,
                    i < 14 && styles.activityDotActive,
                    [3, 9, 14].includes(i) && styles.activityDotRest,
                  ]}
                />
              ))}
            </View>
            <View style={styles.activityLegend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: Colors.lavenderDark }]} />
                <Text style={styles.legendText}>Practice day</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: Colors.peachLight }]} />
                <Text style={styles.legendText}>Rest day</Text>
              </View>
            </View>
          </View>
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
    gap: Spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  section: {
    gap: Spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  metricsCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.base,
    ...Shadow.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  statCard: {
    flex: 1,
    minWidth: '44%',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.base,
    alignItems: 'center',
    ...Shadow.sm,
  },
  statEmoji: {
    fontSize: 28,
    marginBottom: Spacing.sm,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  moodHistoryCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.base,
    ...Shadow.sm,
  },
  moodHistoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  moodHistoryItem: {
    alignItems: 'center',
    gap: 4,
  },
  moodHistoryEmoji: {
    fontSize: 24,
  },
  moodHistoryDay: {
    fontSize: 11,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  moodLogCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.base,
    ...Shadow.sm,
  },
  journalCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.base,
    ...Shadow.sm,
  },
  journalPrompt: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: Spacing.md,
    fontStyle: 'italic',
  },
  journalInput: {
    backgroundColor: Colors.softWhite,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    fontSize: 14,
    color: Colors.textPrimary,
    minHeight: 100,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.md,
  },
  saveButton: {
    backgroundColor: Colors.lavenderDark,
    borderRadius: BorderRadius.full,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  saveButtonDisabled: {
    backgroundColor: Colors.textMuted,
  },
  saveButtonText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  activityCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.base,
    ...Shadow.sm,
  },
  activityGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: Spacing.md,
  },
  activityDot: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: Colors.border,
  },
  activityDotActive: {
    backgroundColor: Colors.lavenderDark,
  },
  activityDotRest: {
    backgroundColor: Colors.peachLight,
  },
  activityLegend: {
    flexDirection: 'row',
    gap: Spacing.xl,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 3,
  },
  legendText: {
    fontSize: 12,
    color: Colors.textMuted,
  },
});
