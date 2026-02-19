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
import { scheduledClasses } from '../data/schedule';
import { JourneyType } from '../types';

const journeyAccent: Record<JourneyType, string> = {
  fertility: Colors.lavenderDark,
  prenatal: Colors.peachDark,
  postnatal: Colors.skyBlueDark,
};

const journeyBg: Record<JourneyType, string> = {
  fertility: Colors.lavenderLight,
  prenatal: Colors.peachLight,
  postnatal: Colors.skyBlueLight,
};

export const ScheduleScreen: React.FC = () => {
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');

  const today = scheduledClasses.filter((c) => c.date === 'Today');
  const upcoming = scheduledClasses.filter((c) => c.date !== 'Today');

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Schedule</Text>
        <View style={styles.viewToggle}>
          <TouchableOpacity
            style={[styles.toggleBtn, viewMode === 'list' && styles.toggleBtnActive]}
            onPress={() => setViewMode('list')}
          >
            <Text style={[styles.toggleText, viewMode === 'list' && styles.toggleTextActive]}>
              ☰ List
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, viewMode === 'calendar' && styles.toggleBtnActive]}
            onPress={() => setViewMode('calendar')}
          >
            <Text style={[styles.toggleText, viewMode === 'calendar' && styles.toggleTextActive]}>
              📅 Cal
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {viewMode === 'calendar' ? (
          <CalendarView />
        ) : (
          <>
            <View style={styles.bookBanner}>
              <View>
                <Text style={styles.bannerTitle}>Book a 1-on-1 Session</Text>
                <Text style={styles.bannerSubtitle}>Expert guidance, just for you</Text>
              </View>
              <TouchableOpacity style={styles.bannerButton} activeOpacity={0.85}>
                <Text style={styles.bannerButtonText}>Book Now</Text>
              </TouchableOpacity>
            </View>

            {today.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Today</Text>
                {today.map((cls) => (
                  <ClassCard key={cls.id} cls={cls} />
                ))}
              </View>
            )}

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Upcoming</Text>
              {upcoming.map((cls) => (
                <ClassCard key={cls.id} cls={cls} />
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const ClassCard: React.FC<{ cls: (typeof scheduledClasses)[0] }> = ({ cls }) => {
  const accent = journeyAccent[cls.journey];
  const bg = journeyBg[cls.journey];

  return (
    <View style={styles.classCard}>
      <View style={[styles.classAccentBar, { backgroundColor: accent }]} />
      <View style={styles.classContent}>
        <View style={styles.classHeader}>
          <View style={[styles.classBadge, { backgroundColor: bg }]}>
            {cls.isLive && <Text style={[styles.classBadgeText, { color: accent }]}>🔴 LIVE</Text>}
            {!cls.isLive && (
              <Text style={[styles.classBadgeText, { color: accent }]}>📹 RECORDED</Text>
            )}
          </View>
          {cls.spots !== undefined && (
            <Text style={styles.spotsText}>{cls.spots} spots left</Text>
          )}
        </View>

        <Text style={styles.classTitle}>{cls.title}</Text>
        <Text style={styles.classInstructor}>👩‍🏫 {cls.instructor}</Text>

        <View style={styles.classMetaRow}>
          <Text style={styles.classMeta}>🗓 {cls.date}</Text>
          <Text style={styles.classMeta}>⏰ {cls.time}</Text>
          <Text style={styles.classMeta}>⏱ {cls.duration} min</Text>
        </View>

        <TouchableOpacity
          style={[styles.joinButton, { backgroundColor: accent }]}
          activeOpacity={0.85}
        >
          <Text style={styles.joinButtonText}>
            {cls.isLive ? 'Join Live Class' : 'Book Session'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const CalendarView: React.FC = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dates = [17, 18, 19, 20, 21, 22, 23];
  const today = 19;

  return (
    <View style={styles.calendarContainer}>
      <View style={styles.calendarHeader}>
        <TouchableOpacity>
          <Text style={styles.calNavArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.calMonthTitle}>February 2026</Text>
        <TouchableOpacity>
          <Text style={styles.calNavArrow}>→</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.calDaysRow}>
        {days.map((day, i) => (
          <View key={day} style={styles.calDayCol}>
            <Text style={styles.calDayName}>{day}</Text>
            <TouchableOpacity
              style={[
                styles.calDateCircle,
                dates[i] === today && styles.calDateCircleToday,
              ]}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.calDateText,
                  dates[i] === today && styles.calDateTextToday,
                ]}
              >
                {dates[i]}
              </Text>
              {[17, 18, 21].includes(dates[i]) && (
                <View style={styles.calDot} />
              )}
            </TouchableOpacity>
          </View>
        ))}
      </View>
      <View style={styles.calClassesList}>
        <Text style={styles.calClassesTitle}>Today's Classes</Text>
        {scheduledClasses.filter((c) => c.date === 'Today').map((cls) => (
          <ClassCard key={cls.id} cls={cls} />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.backgroundGradientStart,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  viewToggle: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.full,
    padding: 3,
    ...Shadow.sm,
  },
  toggleBtn: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  toggleBtnActive: {
    backgroundColor: Colors.lavenderDark,
  },
  toggleText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  toggleTextActive: {
    color: Colors.white,
  },
  scroll: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxxl,
  },
  bookBanner: {
    backgroundColor: Colors.lavenderDark,
    borderRadius: BorderRadius.xl,
    padding: Spacing.base,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xl,
    ...Shadow.md,
  },
  bannerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 2,
  },
  bannerSubtitle: {
    fontSize: 13,
    color: Colors.lavenderLight,
  },
  bannerButton: {
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  bannerButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.lavenderDark,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  classCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
    overflow: 'hidden',
    ...Shadow.md,
  },
  classAccentBar: {
    width: 5,
  },
  classContent: {
    flex: 1,
    padding: Spacing.md,
  },
  classHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  classBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  classBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  spotsText: {
    fontSize: 12,
    color: Colors.warning,
    fontWeight: '600',
  },
  classTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  classInstructor: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  classMetaRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  classMeta: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  joinButton: {
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
  },
  joinButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
  calendarContainer: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.base,
    marginBottom: Spacing.xl,
    ...Shadow.md,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  calNavArrow: {
    fontSize: 20,
    color: Colors.lavenderDark,
    fontWeight: '700',
    paddingHorizontal: Spacing.md,
  },
  calMonthTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  calDaysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  calDayCol: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  calDayName: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  calDateCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  calDateCircleToday: {
    backgroundColor: Colors.lavenderDark,
  },
  calDateText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  calDateTextToday: {
    color: Colors.white,
  },
  calDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: Colors.peachDark,
    position: 'absolute',
    bottom: 2,
  },
  calClassesList: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.md,
  },
  calClassesTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
});
