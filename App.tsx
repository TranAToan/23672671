// TH1 | 23672671 | TRAN A TOAN | #STAMP

import React from 'react';
import { StatusBar } from 'react-native';
import { ThemeProvider } from './src/contexts/ThemeContext';
import HomeScreen from '@screens/HomeScreen';

export default function App() {
  return (
    <ThemeProvider>
      <StatusBar barStyle="default" />
      <HomeScreen />
    </ThemeProvider>
  );
}