import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Colors, Spacing, BorderRadius, Shadow } from '../constants';
import { JourneyType } from '../types';

interface JourneyOption {
  type: JourneyType;
  emoji: string;
  title: string;
  subtitle: string;
  description: string;
  bgColor: string;
  accentColor: string;
  features: string[];
}

const journeys: JourneyOption[] = [
  {
    type: 'fertility',
    emoji: '🧘',
    title: 'Fertility Support',
    subtitle: 'For those trying to conceive',
    description:
      'Gentle, nurturing yoga flows designed to support reproductive health, reduce stress, and balance hormones on your conception journey.',
    bgColor: Colors.lavenderLight,
    accentColor: Colors.lavenderDark,
    features: ['Hip-opening flows', 'Hormone balancing', 'Stress reduction', 'TTC community'],
  },
  {
    type: 'prenatal',
    emoji: '🤰',
    title: 'Prenatal Yoga',
    subtitle: 'Supporting all three trimesters',
    description:
      'Safe, expert-guided sessions tailored to each trimester — building strength, flexibility, and confidence for birth.',
    bgColor: Colors.peachLight,
    accentColor: Colors.peachDark,
    features: ['Trimester-specific flows', 'Birth preparation', 'Back pain relief', 'Labour breathing'],
  },
  {
    type: 'postnatal',
    emoji: '🤱',
    title: 'Postnatal Recovery',
    subtitle: 'Healing and thriving after birth',
    description:
      'Compassionate recovery flows to rebuild your core, heal your pelvic floor, and bond with your baby at your own pace.',
    bgColor: Colors.skyBlueLight,
    accentColor: Colors.skyBlueDark,
    features: ['Pelvic floor rehab', 'Core reconnection', 'Mom & baby yoga', 'Postpartum support'],
  },
];

interface JourneySelectionScreenProps {
  onSelect: (journey: JourneyType) => void;
  onBack: () => void;
}

export const JourneySelectionScreen: React.FC<JourneySelectionScreenProps> = ({
  onSelect,
  onBack,
}) => {
  const [selected, setSelected] = useState<JourneyType | null>(null);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.heading}>Your Journey</Text>
        <Text style={styles.subheading}>
          Choose your path so we can personalise your experience
        </Text>

        <View style={styles.journeysContainer}>
          {journeys.map((journey) => {
            const isSelected = selected === journey.type;
            return (
              <TouchableOpacity
                key={journey.type}
                style={[
                  styles.journeyCard,
                  { borderColor: journey.accentColor },
                  isSelected && { backgroundColor: journey.bgColor, borderWidth: 2.5 },
                  !isSelected && styles.journeyCardUnselected,
                ]}
                onPress={() => setSelected(journey.type)}
                activeOpacity={0.85}
              >
                <View style={styles.journeyHeader}>
                  <View style={[styles.journeyIcon, { backgroundColor: journey.bgColor }]}>
                    <Text style={styles.journeyEmoji}>{journey.emoji}</Text>
                  </View>
                  <View style={styles.journeyTitleBlock}>
                    <Text style={[styles.journeyTitle, { color: Colors.textPrimary }]}>
                      {journey.title}
                    </Text>
                    <Text style={[styles.journeySubtitle, { color: journey.accentColor }]}>
                      {journey.subtitle}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.radioOuter,
                      { borderColor: journey.accentColor },
                      isSelected && { backgroundColor: journey.accentColor },
                    ]}
                  >
                    {isSelected && <Text style={styles.radioCheck}>✓</Text>}
                  </View>
                </View>

                <Text style={styles.journeyDesc}>{journey.description}</Text>

                <View style={styles.featuresList}>
                  {journey.features.map((feature, idx) => (
                    <View key={idx} style={styles.featureItem}>
                      <Text style={[styles.featureDot, { color: journey.accentColor }]}>•</Text>
                      <Text style={styles.featureText}>{feature}</Text>
                    </View>
                  ))}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={[styles.continueButton, !selected && styles.continueButtonDisabled]}
          onPress={() => selected && onSelect(selected)}
          disabled={!selected}
          activeOpacity={0.85}
        >
          <Text style={styles.continueText}>
            {selected ? `Start ${journeys.find((j) => j.type === selected)?.title} →` : 'Select a journey to continue'}
          </Text>
        </TouchableOpacity>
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
  backButton: {
    marginBottom: Spacing.lg,
  },
  backText: {
    fontSize: 15,
    color: Colors.lavenderDark,
    fontWeight: '600',
  },
  heading: {
    fontSize: 30,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  subheading: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginBottom: Spacing.xl,
    lineHeight: 22,
  },
  journeysContainer: {
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  journeyCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.base,
    borderWidth: 1.5,
    ...Shadow.md,
  },
  journeyCardUnselected: {
    borderColor: Colors.border,
  },
  journeyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  journeyIcon: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  journeyEmoji: {
    fontSize: 28,
  },
  journeyTitleBlock: {
    flex: 1,
  },
  journeyTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 2,
  },
  journeySubtitle: {
    fontSize: 13,
    fontWeight: '500',
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCheck: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '700',
  },
  journeyDesc: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  featuresList: {
    gap: 4,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  featureDot: {
    fontSize: 16,
    fontWeight: '700',
  },
  featureText: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  continueButton: {
    backgroundColor: Colors.lavenderDark,
    paddingVertical: Spacing.base,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    ...Shadow.lg,
  },
  continueButtonDisabled: {
    backgroundColor: Colors.textMuted,
  },
  continueText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
});
