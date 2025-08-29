// app/_layout.js
import React from 'react';
import { Slot } from 'expo-router';
import { Provider as PaperProvider, MD3LightTheme } from 'react-native-paper';
import { AuthProvider } from '../app/(tabs)/src/state/authContext';
import { UIProvider } from '../app/(tabs)/src/state/uiContext';

const theme = { ...MD3LightTheme, colors: { ...MD3LightTheme.colors, primary: '#ae9efdff' } };

export default function RootLayout() {
  return (
    <PaperProvider theme={theme}>
      <AuthProvider>
        <UIProvider>
          <Slot />
        </UIProvider>
      </AuthProvider>
    </PaperProvider>
  );
}
