// /app/components/ViewMyPastExperiences.jsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useContext, useEffect, useState } from 'react';
import {
  FlatList,
  Platform,
  Pressable,
  RefreshControl,
  SafeAreaView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { useSelector } from 'react-redux';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
import { ScreenContext } from './App';
import styles from './styleSheets/ViewMyPastExperiencesStyles';
import { useTheme } from './useTheme';

export default function ViewMyPastExperiences() {
  const { setScreen } = useContext(ScreenContext);
  const { isDarkTheme, theme } = useTheme(); // get both dark flag & palette

  const [token, setToken] = useState(null);
  const [items, setItems] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API = Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  // Load token
  useEffect(() => {
    (async () => {
      const t = await AsyncStorage.getItem('sessionToken');
      setToken(t || null);
    })();
  }, []);

  // Fetch user experiences
  const load = useCallback(async () => {
    if (!token) return;
    try {
      const url = `${API}/account/myPastExperiences`;
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(`pastExperiences ${res.status}`);
      const data = await res.json();
      data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      setItems(data);
    } catch (e) {
      console.warn('load experiences:', e?.message || e);
    }
  }, [token]);

  useEffect(() => {
    load();
  }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  // Define palette for consistency
  const bgColor = isDarkTheme ? '#000' : '#fff';
  const cardBg = isDarkTheme ? '#111' : '#f9f9f9';
  const textColor = isDarkTheme ? '#fff' : '#000';
  const subTextColor = isDarkTheme ? '#aaa' : '#555';
  const borderColor = isDarkTheme ? '#444' : '#ccc';
  const accentColor = isDarkTheme ? '#fff' : '#000';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]}>
      <StatusBar
        barStyle={isDarkTheme ? 'light-content' : 'dark-content'}
        backgroundColor={bgColor}
      />

      {/* Header */}
      <View
        style={{
          backgroundColor: bgColor,
          borderBottomColor: borderColor,
          borderBottomWidth: 1,
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: 10,
          paddingHorizontal: 12,
        }}
      >
        <Pressable
          onPress={() => setScreen('manageAccount')}
          style={({ pressed }) => [
            {
              backgroundColor: accentColor,
              borderRadius: 20,
              paddingHorizontal: 16,
              paddingVertical: 6,
              marginRight: 10,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <Text
            style={{
              color: bgColor,
              fontWeight: '600',
            }}
          >
            Back
          </Text>
        </Pressable>

        <Text
          style={{
            color: textColor,
            fontWeight: '700',
            fontSize: 16,
          }}
        >
          Your Past Experiences
        </Text>
      </View>

      {/* List */}
      <FlatList
        contentContainerStyle={{
          backgroundColor: bgColor,
          padding: 10,
          flexGrow: 1,
        }}
        data={items}
        keyExtractor={(item) => String(item.id)}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={accentColor}
            colors={[accentColor]} // for Android spinner
          />
        }
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: cardBg,
              borderColor: borderColor,
              borderWidth: 1,
              marginVertical: 8,
              borderRadius: 10,
              padding: 12,
            }}
          >
            <Text
              style={{
                color: textColor,
                fontWeight: '700',
                fontSize: 16,
              }}
            >
              {item.trip_name}
            </Text>

            <Text
              style={{
                color: subTextColor,
                fontSize: 12,
                marginTop: 4,
              }}
            >
              {new Date(item.created_at).toLocaleDateString()}
            </Text>

            <Text
              style={{
                color: textColor,
                marginTop: 6,
                lineHeight: 20,
              }}
            >
              {item.experience}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text
            style={{
              color: subTextColor,
              textAlign: 'center',
              marginTop: 40,
              fontSize: 14,
            }}
          >
            You haven’t shared any past experiences yet.
          </Text>
        }
      />
    </SafeAreaView>
  );
}
