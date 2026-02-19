import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Colors, Shadow, BorderRadius } from '../constants';
import { JourneyType } from '../types';
import {
  HomeScreen,
  LibraryScreen,
  ScheduleScreen,
  ProgressScreen,
  CommunityScreen,
  ProfileScreen,
} from '../screens';

type TabName = 'Home' | 'Library' | 'Schedule' | 'Progress' | 'Community' | 'Profile';

const tabs: { name: TabName; emoji: string; label: string }[] = [
  { name: 'Home', emoji: '🏠', label: 'Home' },
  { name: 'Library', emoji: '📚', label: 'Library' },
  { name: 'Schedule', emoji: '🗓️', label: 'Schedule' },
  { name: 'Progress', emoji: '📊', label: 'Progress' },
  { name: 'Community', emoji: '👭', label: 'Community' },
  { name: 'Profile', emoji: '👤', label: 'Profile' },
];

interface TabNavigatorProps {
  journey: JourneyType;
  onChangeJourney: () => void;
}

export const TabNavigator: React.FC<TabNavigatorProps> = ({ journey, onChangeJourney }) => {
  const [activeTab, setActiveTab] = React.useState<TabName>('Home');

  const renderScreen = () => {
    switch (activeTab) {
      case 'Home':
        return <HomeScreen journey={journey} userName="Sarah" />;
      case 'Library':
        return <LibraryScreen />;
      case 'Schedule':
        return <ScheduleScreen />;
      case 'Progress':
        return <ProgressScreen />;
      case 'Community':
        return <CommunityScreen />;
      case 'Profile':
        return <ProfileScreen journey={journey} onChangeJourney={onChangeJourney} />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.screen}>{renderScreen()}</View>
      <View style={styles.tabBar}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.name;
          return (
            <TouchableOpacity
              key={tab.name}
              style={styles.tabItem}
              onPress={() => setActiveTab(tab.name)}
              activeOpacity={0.75}
            >
              <View style={[styles.tabIconContainer, isActive && styles.tabIconContainerActive]}>
                <Text style={[styles.tabEmoji, isActive && styles.tabEmojiActive]}>
                  {tab.emoji}
                </Text>
              </View>
              <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundGradientStart,
  },
  screen: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    paddingBottom: Platform.OS === 'ios' ? 20 : 8,
    paddingTop: 8,
    paddingHorizontal: 4,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    ...Shadow.md,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  tabIconContainer: {
    width: 36,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BorderRadius.sm,
  },
  tabIconContainerActive: {
    backgroundColor: Colors.lavenderLight,
  },
  tabEmoji: {
    fontSize: 18,
    opacity: 0.6,
  },
  tabEmojiActive: {
    opacity: 1,
  },
  tabLabel: {
    fontSize: 9,
    fontWeight: '500',
    color: Colors.textMuted,
  },
  tabLabelActive: {
    color: Colors.lavenderDark,
    fontWeight: '700',
  },
});
