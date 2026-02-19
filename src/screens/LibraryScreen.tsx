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
import { SessionCard } from '../components/SessionCard';
import { sessions } from '../data/sessions';
import { JourneyType, SessionIntensity } from '../types';

type DurationFilter = 'all' | 'short' | 'medium' | 'long';

const journeyTabs: { type: JourneyType | 'all'; label: string; emoji: string }[] = [
  { type: 'all', label: 'All', emoji: '✨' },
  { type: 'fertility', label: 'Fertility', emoji: '🧘' },
  { type: 'prenatal', label: 'Prenatal', emoji: '🤰' },
  { type: 'postnatal', label: 'Postnatal', emoji: '🤱' },
];

const intensityFilters: { type: SessionIntensity | 'all'; label: string }[] = [
  { type: 'all', label: 'Any' },
  { type: 'gentle', label: 'Gentle' },
  { type: 'moderate', label: 'Moderate' },
  { type: 'active', label: 'Active' },
];

const durationFilters: { type: DurationFilter; label: string }[] = [
  { type: 'all', label: 'Any' },
  { type: 'short', label: '< 20 min' },
  { type: 'medium', label: '20-35 min' },
  { type: 'long', label: '35+ min' },
];

export const LibraryScreen: React.FC = () => {
  const [activeJourney, setActiveJourney] = useState<JourneyType | 'all'>('all');
  const [activeIntensity, setActiveIntensity] = useState<SessionIntensity | 'all'>('all');
  const [activeDuration, setActiveDuration] = useState<DurationFilter>('all');

  const filteredSessions = sessions.filter((session) => {
    if (activeJourney !== 'all' && session.journey !== activeJourney) return false;
    if (activeIntensity !== 'all' && session.intensity !== activeIntensity) return false;
    if (activeDuration === 'short' && session.duration >= 20) return false;
    if (activeDuration === 'medium' && (session.duration < 20 || session.duration > 35)) return false;
    if (activeDuration === 'long' && session.duration <= 35) return false;
    return true;
  });

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Session Library</Text>
        <Text style={styles.subtitle}>{filteredSessions.length} sessions available</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabsContainer}
        style={styles.tabsScroll}
      >
        {journeyTabs.map((tab) => (
          <TouchableOpacity
            key={tab.type}
            style={[styles.tab, activeJourney === tab.type && styles.tabActive]}
            onPress={() => setActiveJourney(tab.type)}
            activeOpacity={0.8}
          >
            <Text style={styles.tabEmoji}>{tab.emoji}</Text>
            <Text style={[styles.tabLabel, activeJourney === tab.type && styles.tabLabelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.filtersSection}>
          <Text style={styles.filterTitle}>Intensity</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.filterRow}>
              {intensityFilters.map((f) => (
                <TouchableOpacity
                  key={f.type}
                  style={[styles.filterChip, activeIntensity === f.type && styles.filterChipActive]}
                  onPress={() => setActiveIntensity(f.type)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.filterChipText, activeIntensity === f.type && styles.filterChipTextActive]}>
                    {f.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <Text style={styles.filterTitle}>Duration</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.filterRow}>
              {durationFilters.map((f) => (
                <TouchableOpacity
                  key={f.type}
                  style={[styles.filterChip, activeDuration === f.type && styles.filterChipActive]}
                  onPress={() => setActiveDuration(f.type)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.filterChipText, activeDuration === f.type && styles.filterChipTextActive]}>
                    {f.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {filteredSessions.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyTitle}>No sessions found</Text>
            <Text style={styles.emptyDesc}>Try adjusting your filters</Text>
          </View>
        ) : (
          filteredSessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              onPress={() => {}}
              onAddToPlan={() => {}}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.backgroundGradientStart,
  },
  header: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: 2,
  },
  tabsScroll: {
    marginBottom: Spacing.md,
  },
  tabsContainer: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
    flexDirection: 'row',
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.border,
    gap: 5,
    ...Shadow.sm,
  },
  tabActive: {
    backgroundColor: Colors.lavenderDark,
    borderColor: Colors.lavenderDark,
  },
  tabEmoji: {
    fontSize: 14,
  },
  tabLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  tabLabelActive: {
    color: Colors.white,
  },
  scroll: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxxl,
  },
  filtersSection: {
    marginBottom: Spacing.lg,
  },
  filterTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.sm,
    marginTop: Spacing.md,
  },
  filterRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  filterChipActive: {
    backgroundColor: Colors.lavenderLight,
    borderColor: Colors.lavenderDark,
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  filterChipTextActive: {
    color: Colors.lavenderDark,
    fontWeight: '700',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xxxl,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  emptyDesc: {
    fontSize: 14,
    color: Colors.textMuted,
  },
});
