import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import { Colors, Spacing, BorderRadius, Typography, Shadow } from '../constants';

const { width } = Dimensions.get('window');

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

const features = [
  { emoji: '🧘', title: 'Fertility Support', desc: 'Nurturing flows for your TTC journey' },
  { emoji: '🤰', title: 'Prenatal Yoga', desc: 'Safe sessions for every trimester' },
  { emoji: '🤱', title: 'Postnatal Recovery', desc: 'Heal and reconnect after birth' },
];

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onGetStarted }) => {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <View style={styles.heroEmoji}>
            <Text style={styles.heroEmojiText}>🌸</Text>
          </View>
          <Text style={styles.appName}>BloomYoga</Text>
          <Text style={styles.tagline}>Nurturing every step of your{'\n'}motherhood journey</Text>
          <Text style={styles.subTagline}>
            Personalized yoga for fertility, pregnancy, and postnatal recovery — crafted with love and care.
          </Text>
        </View>

        <View style={styles.featuresSection}>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureCard}>
              <View style={styles.featureIconContainer}>
                <Text style={styles.featureIcon}>{feature.emoji}</Text>
              </View>
              <View style={styles.featureText}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDesc}>{feature.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.trustSection}>
          <View style={styles.trustItem}>
            <Text style={styles.trustNumber}>10K+</Text>
            <Text style={styles.trustLabel}>Active members</Text>
          </View>
          <View style={styles.trustDivider} />
          <View style={styles.trustItem}>
            <Text style={styles.trustNumber}>150+</Text>
            <Text style={styles.trustLabel}>Expert sessions</Text>
          </View>
          <View style={styles.trustDivider} />
          <View style={styles.trustItem}>
            <Text style={styles.trustNumber}>4.9★</Text>
            <Text style={styles.trustLabel}>App rating</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.ctaButton} onPress={onGetStarted} activeOpacity={0.85}>
          <Text style={styles.ctaText}>Get Started 🌿</Text>
        </TouchableOpacity>

        <Text style={styles.disclaimer}>
          Free to start · No credit card required
        </Text>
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
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.xxxl,
    alignItems: 'center',
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: Spacing.xxl,
  },
  heroEmoji: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.lavenderLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
    ...Shadow.md,
  },
  heroEmojiText: {
    fontSize: 48,
  },
  appName: {
    fontSize: 36,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 22,
    fontWeight: '600',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.md,
    lineHeight: 30,
  },
  subTagline: {
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: Spacing.md,
  },
  featuresSection: {
    width: '100%',
    marginBottom: Spacing.xl,
    gap: Spacing.md,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.base,
    gap: Spacing.md,
    ...Shadow.sm,
  },
  featureIconContainer: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.lavenderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureIcon: {
    fontSize: 28,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  featureDesc: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  trustSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.base,
    marginBottom: Spacing.xxl,
    ...Shadow.sm,
  },
  trustItem: {
    alignItems: 'center',
  },
  trustNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.lavenderDark,
  },
  trustLabel: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  trustDivider: {
    width: 1,
    height: 36,
    backgroundColor: Colors.border,
  },
  ctaButton: {
    backgroundColor: Colors.lavenderDark,
    paddingVertical: Spacing.base,
    paddingHorizontal: Spacing.xxxl,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.md,
    ...Shadow.lg,
  },
  ctaText: {
    color: Colors.white,
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  disclaimer: {
    fontSize: 12,
    color: Colors.textMuted,
  },
});
