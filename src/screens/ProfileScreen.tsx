import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { Colors, Spacing, BorderRadius, Shadow } from '../constants';
import { JourneyBadge } from '../components/JourneyBadge';
import { JourneyType } from '../types';

interface ProfileScreenProps {
  journey: JourneyType;
  onChangeJourney: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ journey, onChangeJourney }) => {
  const [notifications, setNotifications] = useState(true);
  const [weeklyReminders, setWeeklyReminders] = useState(true);
  const [moodReminders, setMoodReminders] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarEmoji}>👩</Text>
            <TouchableOpacity style={styles.editAvatarBtn}>
              <Text style={styles.editAvatarText}>✏️</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>Sarah Johnson</Text>
          <Text style={styles.userEmail}>sarah.j@example.com</Text>
          <View style={styles.journeyTag}>
            <JourneyBadge journey={journey} size="md" />
          </View>
        </View>

        <View style={styles.subscriptionBanner}>
          <View>
            <Text style={styles.subscriptionLabel}>FREE PLAN</Text>
            <Text style={styles.subscriptionTitle}>Upgrade to Premium ✨</Text>
            <Text style={styles.subscriptionDesc}>Unlock all sessions, live classes & more</Text>
          </View>
          <TouchableOpacity style={styles.upgradeButton} activeOpacity={0.85}>
            <Text style={styles.upgradeText}>Upgrade</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Info</Text>
          <View style={styles.infoCard}>
            <InfoRow icon="🌸" label="Journey" value="Prenatal Yoga" onPress={() => {}} />
            <InfoRow icon="📅" label="Due date" value="June 2026" onPress={() => {}} />
            <InfoRow icon="🎯" label="Weekly goal" value="4 sessions / week" onPress={() => {}} />
            <InfoRow icon="🌍" label="Location" value="London, UK" onPress={() => {}} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <View style={styles.infoCard}>
            <ToggleRow
              icon="🔔"
              label="Push notifications"
              value={notifications}
              onToggle={setNotifications}
            />
            <ToggleRow
              icon="📅"
              label="Weekly reminders"
              value={weeklyReminders}
              onToggle={setWeeklyReminders}
            />
            <ToggleRow
              icon="😊"
              label="Mood check-in reminders"
              value={moodReminders}
              onToggle={setMoodReminders}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.infoCard}>
            <InfoRow icon="🎨" label="Theme" value={theme === 'light' ? 'Light' : 'Dark'} onPress={() => setTheme(t => t === 'light' ? 'dark' : 'light')} />
            <InfoRow icon="🌐" label="Language" value="English" onPress={() => {}} />
            <InfoRow icon="💪" label="Change journey" value="" onPress={onChangeJourney} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Integrations</Text>
          <View style={styles.infoCard}>
            <IntegrationRow icon="🍎" label="Apple Health" connected={false} />
            <IntegrationRow icon="🏃" label="Google Fit" connected={false} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <View style={styles.infoCard}>
            <InfoRow icon="❓" label="Help & FAQ" value="" onPress={() => {}} />
            <InfoRow icon="📝" label="Privacy Policy" value="" onPress={() => {}} />
            <InfoRow icon="⭐" label="Rate the app" value="" onPress={() => {}} />
            <InfoRow icon="💬" label="Contact us" value="" onPress={() => {}} />
          </View>
        </View>

        <TouchableOpacity style={styles.signOutButton} activeOpacity={0.85}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>BloomYoga v1.0.0 · Made with 💕</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

interface InfoRowProps {
  icon: string;
  label: string;
  value: string;
  onPress: () => void;
}

const InfoRow: React.FC<InfoRowProps> = ({ icon, label, value, onPress }) => (
  <TouchableOpacity style={styles.infoRow} onPress={onPress} activeOpacity={0.7}>
    <Text style={styles.infoIcon}>{icon}</Text>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue}>{value}</Text>
    <Text style={styles.infoArrow}>›</Text>
  </TouchableOpacity>
);

interface ToggleRowProps {
  icon: string;
  label: string;
  value: boolean;
  onToggle: (v: boolean) => void;
}

const ToggleRow: React.FC<ToggleRowProps> = ({ icon, label, value, onToggle }) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoIcon}>{icon}</Text>
    <Text style={[styles.infoLabel, { flex: 1 }]}>{label}</Text>
    <Switch
      value={value}
      onValueChange={onToggle}
      trackColor={{ false: Colors.border, true: Colors.lavenderDark }}
      thumbColor={Colors.white}
    />
  </View>
);

interface IntegrationRowProps {
  icon: string;
  label: string;
  connected: boolean;
}

const IntegrationRow: React.FC<IntegrationRowProps> = ({ icon, label, connected }) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoIcon}>{icon}</Text>
    <Text style={[styles.infoLabel, { flex: 1 }]}>{label}</Text>
    <TouchableOpacity
      style={[styles.connectButton, connected && styles.connectedButton]}
      activeOpacity={0.85}
    >
      <Text style={[styles.connectText, connected && styles.connectedText]}>
        {connected ? 'Connected ✓' : 'Connect'}
      </Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.backgroundGradientStart,
  },
  scroll: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.xl,
  },
  profileHeader: {
    alignItems: 'center',
    paddingBottom: Spacing.lg,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: Spacing.md,
  },
  avatarEmoji: {
    fontSize: 72,
    width: 96,
    height: 96,
    textAlign: 'center',
    lineHeight: 96,
    backgroundColor: Colors.lavenderLight,
    borderRadius: 48,
    overflow: 'hidden',
  },
  editAvatarBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.sm,
  },
  editAvatarText: {
    fontSize: 14,
  },
  userName: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: Colors.textMuted,
    marginBottom: Spacing.md,
  },
  journeyTag: {
    alignSelf: 'center',
  },
  subscriptionBanner: {
    backgroundColor: Colors.lavenderDark,
    borderRadius: BorderRadius.xl,
    padding: Spacing.base,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...Shadow.md,
  },
  subscriptionLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.lavenderLight,
    letterSpacing: 1,
    marginBottom: 2,
  },
  subscriptionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 2,
  },
  subscriptionDesc: {
    fontSize: 12,
    color: Colors.lavenderLight,
  },
  upgradeButton: {
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  upgradeText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.lavenderDark,
  },
  section: {
    gap: Spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  infoCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    ...Shadow.sm,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.base,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.md,
  },
  infoIcon: {
    fontSize: 20,
    width: 28,
  },
  infoLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  infoValue: {
    fontSize: 14,
    color: Colors.textMuted,
    marginRight: Spacing.sm,
  },
  infoArrow: {
    fontSize: 20,
    color: Colors.textMuted,
    fontWeight: '300',
  },
  connectButton: {
    backgroundColor: Colors.lavenderLight,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  connectedButton: {
    backgroundColor: '#E8F8EC',
  },
  connectText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.lavenderDark,
  },
  connectedText: {
    color: Colors.success,
  },
  signOutButton: {
    borderWidth: 1.5,
    borderColor: Colors.error,
    borderRadius: BorderRadius.full,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  signOutText: {
    color: Colors.error,
    fontSize: 15,
    fontWeight: '700',
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    color: Colors.textMuted,
  },
});
