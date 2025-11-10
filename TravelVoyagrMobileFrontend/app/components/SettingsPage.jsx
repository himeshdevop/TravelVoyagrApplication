



// components/SettingsPage.jsx
import { Ionicons } from '@expo/vector-icons';
import React, { useContext, useState } from 'react';
import {
  Alert,
  Linking,
  Platform,
  SafeAreaView,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSelector } from 'react-redux';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
import { ScreenContext } from './App';
import styles from './styleSheets/SettingsPageStyles';
import { useTheme } from './useTheme';

export default function SettingsPage() {
  const { setScreen } = useContext(ScreenContext);
  const { theme, isDarkTheme, setIsDarkTheme } = useTheme(); 
  const [isLocationAccurate, setIsLocationAccurate] = useState(false);

  const reduxBase = useSelector(selectBackendBaseUrl);
  const API_BASE =
    Platform.OS === 'web' ? 'http://localhost:3000' : reduxBase;

  const updateThemeOnBackend = async (selectedTheme) => {
    try {
      console.log('[Settings] updateTheme →', `${API_BASE}/update-theme`, selectedTheme);
      await fetch(`${API_BASE}/update-theme`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ theme: selectedTheme }),
      });
    } catch (error) {
      console.error('Theme update failed:', error);
    }
  };

  const openAppPermissionsSettings = () => {
    if (Platform.OS === 'ios') {
      Linking.openURL('app-settings:').catch(() =>
        Alert.alert('Unable to open settings')
      );
    } else {
      Linking.openSettings().catch(() =>
        Alert.alert('Unable to open settings')
      );
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <TouchableOpacity style={styles.backButton} onPress={() => setScreen('home')}>
        <Ionicons name="arrow-back" size={24} color={theme.iconColor} />
      </TouchableOpacity>

      <ScrollView style={{ padding: 10 }}>
        <Text
          style={{
            fontSize: 28,
            fontWeight: 'bold',
            marginBottom: 20,
            color: theme.text,
            textAlign: 'center',
            textShadowColor: theme.textShadowColor,
            textShadowOffset: { width: 0, height: 1 },
            textShadowRadius: 2,
          }}
        >
          Settings
        </Text>

        <View
          style={[
            styles.section,
            {
              backgroundColor: theme.sectionBackground,
              borderColor: theme.sectionBorder,
              borderWidth: theme.isDark ? 1 : 0,
              borderRadius: 8,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: theme.text }]}>General</Text>

          <TouchableOpacity style={styles.itemBox} onPress={() => setScreen('notifications')}>
            <Text style={[styles.itemText]}>Notifications</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.itemBox} onPress={openAppPermissionsSettings}>
            <Text style={[styles.itemText]}>App Permissions</Text>
          </TouchableOpacity>

          <View style={styles.itemBoxRow}>
            <Text style={[styles.itemText]}>Theme (Light/Dark)</Text>
            <Switch
              value={isDarkTheme}
              onValueChange={(val) => {
                setIsDarkTheme(val);
                const selectedTheme = val ? 'dark' : 'light';
                updateThemeOnBackend(selectedTheme);
              }}
              thumbColor={isDarkTheme ? '#fff' : '#000'}
              trackColor={{ false: '#43196cff', true: '#4070c5ff' }}
            />
          </View>
        </View>

        <View
          style={[
            styles.section,
            {
              backgroundColor: theme.sectionBackground,
              borderColor: theme.sectionBorder,
              borderWidth: theme.isDark ? 1 : 0,
              borderRadius: 8,
              marginTop: 20,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Security</Text>

          <TouchableOpacity style={styles.itemBox} onPress={() => setScreen('managePrivacy')}>
            <Text style={[styles.itemText]}>Privacy Controls</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.itemBox} onPress={() => setScreen('terms')}>
            <Text style={[styles.itemText]}>Terms & Conditions</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[
            styles.signOutButton,
            {
              backgroundColor: theme.signOutBackground,
              borderColor: theme.sectionBorder,
              borderWidth: theme.isDark ? 1 : 0,
              borderRadius: 8,
              marginTop: 30,
            },
          ]}
          onPress={() => setScreen('login')}
        >
          <Text style={[styles.signOutText, { color: theme.text }]}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
