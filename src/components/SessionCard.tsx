import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, BorderRadius, Shadow, Spacing, Typography } from '../constants';
import { YogaSession } from '../types';

interface SessionCardProps {
  session: YogaSession;
  onPress: () => void;
  onAddToPlan?: () => void;
  compact?: boolean;
}

const intensityColor: Record<string, string> = {
  gentle: Colors.success,
  moderate: Colors.warning,
  active: Colors.peachDark,
};

const journeyBg: Record<string, string> = {
  fertility: Colors.lavenderLight,
  prenatal: Colors.peachLight,
  postnatal: Colors.skyBlueLight,
};

export const SessionCard: React.FC<SessionCardProps> = ({
  session,
  onPress,
  onAddToPlan,
  compact = false,
}) => {
  return (
    <TouchableOpacity
      style={[styles.card, compact && styles.cardCompact]}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <View style={[styles.thumbnailContainer, { backgroundColor: journeyBg[session.journey] }]}>
        <Text style={styles.thumbnail}>{session.thumbnail}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.topRow}>
          <View
            style={[styles.intensityBadge, { backgroundColor: intensityColor[session.intensity] + '33' }]}
          >
            <Text style={[styles.intensityText, { color: intensityColor[session.intensity] }]}>
              {session.intensity}
            </Text>
          </View>
          {session.trimester && (
            <View style={styles.trimesterBadge}>
              <Text style={styles.trimesterText}>{session.trimester}</Text>
            </View>
          )}
        </View>

        <Text style={styles.title} numberOfLines={compact ? 1 : 2}>
          {session.title}
        </Text>

        {!compact && (
          <Text style={styles.description} numberOfLines={2}>
            {session.description}
          </Text>
        )}

        <View style={styles.meta}>
          <Text style={styles.metaText}>⏱ {session.duration} min</Text>
          <Text style={styles.metaText}>👩‍🏫 {session.instructor}</Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.playButton} onPress={onPress} activeOpacity={0.8}>
            <Text style={styles.playButtonText}>▶  Play</Text>
          </TouchableOpacity>
          {onAddToPlan && (
            <TouchableOpacity style={styles.addButton} onPress={onAddToPlan} activeOpacity={0.8}>
              <Text style={styles.addButtonText}>+ Plan</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
    flexDirection: 'row',
    overflow: 'hidden',
    ...Shadow.md,
  },
  cardCompact: {
    marginBottom: Spacing.sm,
  },
  thumbnailContainer: {
    width: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbnail: {
    fontSize: 40,
  },
  content: {
    flex: 1,
    padding: Spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  intensityBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  intensityText: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  trimesterBadge: {
    backgroundColor: Colors.lavenderLight,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  trimesterText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.lavenderDark,
    textTransform: 'capitalize',
  },
  title: {
    ...Typography.h4,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  description: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  meta: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  metaText: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  playButton: {
    backgroundColor: Colors.lavenderDark,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  playButtonText: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: Colors.lavenderLight,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  addButtonText: {
    color: Colors.lavenderDark,
    fontSize: 13,
    fontWeight: '600',
  },
});
