import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { WelcomeScreen, JourneySelectionScreen } from './src/screens';
import { TabNavigator } from './src/navigation/TabNavigator';
import { JourneyType } from './src/types';

type AppState = 'welcome' | 'journey-selection' | 'main';

export default function App() {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [journey, setJourney] = useState<JourneyType>('prenatal');

  const handleGetStarted = () => setAppState('journey-selection');
  const handleJourneySelect = (selected: JourneyType) => {
    setJourney(selected);
    setAppState('main');
  };
  const handleBack = () => setAppState('welcome');
  const handleChangeJourney = () => setAppState('journey-selection');

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {appState === 'welcome' && <WelcomeScreen onGetStarted={handleGetStarted} />}
      {appState === 'journey-selection' && (
        <JourneySelectionScreen onSelect={handleJourneySelect} onBack={handleBack} />
      )}
      {appState === 'main' && (
        <TabNavigator journey={journey} onChangeJourney={handleChangeJourney} />
      )}
    </SafeAreaProvider>
  );
}
