// app/index.tsx
import React from 'react';
import { Provider } from 'react-redux';
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';


import { store } from '../redux/store';      // adjust if needed
import App from './components/App';

export default function Index() {
  return (
    <Provider store={store}>
      {/* SafeAreaProvider ensures notch/home bar responsiveness */}
      <SafeAreaProvider>
        {/* hide the native header */}
        <Stack.Screen options={{ headerShown: false }} />
        <App />
      </SafeAreaProvider>
    </Provider>
  );
}
