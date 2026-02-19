import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, BorderRadius, Spacing } from '../constants';
import { MoodType } from '../types';

interface Mood {
  type: MoodType;
  emoji: string;
  label: string;
  color: string;
}

const moods: Mood[] = [
  { type: 'great', emoji: '🌟', label: 'Great', color: Colors.success },
  { type: 'good', emoji: '😊', label: 'Good', color: Colors.lavenderDark },
  { type: 'okay', emoji: '😌', label: 'Okay', color: Colors.warning },
  { type: 'tired', emoji: '😴', label: 'Tired', color: Colors.skyBlueDark },
  { type: 'stressed', emoji: '😮‍💨', label: 'Stressed', color: Colors.peachDark },
];

interface MoodSelectorProps {
  onSelect?: (mood: MoodType) => void;
  selected?: MoodType;
}

export const MoodSelector: React.FC<MoodSelectorProps> = ({ onSelect, selected }) => {
  const [activeMood, setActiveMood] = useState<MoodType | undefined>(selected);

  const handleSelect = (mood: MoodType) => {
    setActiveMood(mood);
    onSelect?.(mood);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>How are you feeling today?</Text>
      <View style={styles.moodsRow}>
        {moods.map((mood) => (
          <TouchableOpacity
            key={mood.type}
            style={[
              styles.moodItem,
              activeMood === mood.type && { backgroundColor: mood.color + '22', borderColor: mood.color },
            ]}
            onPress={() => handleSelect(mood.type)}
            activeOpacity={0.8}
          >
            <Text style={styles.moodEmoji}>{mood.emoji}</Text>
            <Text
              style={[styles.moodLabel, activeMood === mood.type && { color: mood.color, fontWeight: '600' }]}
            >
              {mood.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  question: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  moodsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  moodItem: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    minWidth: 60,
  },
  moodEmoji: {
    fontSize: 24,
    marginBottom: 2,
  },
  moodLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: '400',
  },
});
