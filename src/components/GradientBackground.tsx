import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { Colors } from '../constants';

interface GradientBackgroundProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: 'hero' | 'lavender' | 'peach' | 'skyBlue' | 'fertility' | 'prenatal' | 'postnatal';
}

const variantColors: Record<string, string> = {
  hero: Colors.backgroundGradientStart,
  lavender: Colors.lavenderLight,
  peach: Colors.peachLight,
  skyBlue: Colors.skyBlueLight,
  fertility: Colors.lavenderLight,
  prenatal: Colors.peachLight,
  postnatal: Colors.skyBlueLight,
};

export const GradientBackground: React.FC<GradientBackgroundProps> = ({
  children,
  style,
  variant = 'hero',
}) => {
  return (
    <View style={[styles.container, { backgroundColor: variantColors[variant] }, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
