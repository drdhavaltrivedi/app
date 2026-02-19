import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, BorderRadius } from '../constants';
import { JourneyType } from '../types';

const journeyConfig: Record<JourneyType, { emoji: string; label: string; bg: string; text: string }> = {
  fertility: {
    emoji: '🧘',
    label: 'Fertility Support',
    bg: Colors.lavenderLight,
    text: Colors.lavenderDark,
  },
  prenatal: {
    emoji: '🤰',
    label: 'Prenatal Yoga',
    bg: Colors.peachLight,
    text: Colors.peachDark,
  },
  postnatal: {
    emoji: '🤱',
    label: 'Postnatal Recovery',
    bg: Colors.skyBlueLight,
    text: Colors.skyBlueDark,
  },
};

interface JourneyBadgeProps {
  journey: JourneyType;
  size?: 'sm' | 'md';
}

export const JourneyBadge: React.FC<JourneyBadgeProps> = ({ journey, size = 'md' }) => {
  const config = journeyConfig[journey];

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: config.bg },
        size === 'sm' && styles.badgeSm,
      ]}
    >
      <Text style={styles.emoji}>{config.emoji}</Text>
      <Text style={[styles.label, { color: config.text }, size === 'sm' && styles.labelSm]}>
        {config.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: BorderRadius.full,
    gap: 4,
  },
  badgeSm: {
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  emoji: {
    fontSize: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
  },
  labelSm: {
    fontSize: 11,
  },
});
