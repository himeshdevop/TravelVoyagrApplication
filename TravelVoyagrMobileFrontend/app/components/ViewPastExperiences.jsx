// /app/components/ViewUserPastExperiences.jsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useContext, useEffect, useState } from 'react';
import { FlatList, Platform, Pressable, SafeAreaView, StatusBar, Text, View } from 'react-native';
import { useSelector } from 'react-redux';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
import { ScreenContext } from './App';
import styles from './styleSheets/ViewUserPastExperiencesStyles';
import { useTheme } from './useTheme'; // 🔥 for theme detection

export default function ViewUserPastExperiences() {
  const { setScreen } = useContext(ScreenContext);
  const { isDarkTheme } = useTheme(); // ✅ handle dark mode
  const selectedProfile = useSelector((state) => state.selectedSearchUser);

  const [token, setToken] = useState(null);
  const [items, setItems] = useState([]);

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API = Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  // Load token
  useEffect(() => {
    (async () => {
      const t = await AsyncStorage.getItem('sessionToken');
      if (!t) return;
      setToken(t);
    })();
  }, []);

  // Fetch user's past experiences
  useEffect(() => {
    const viewedUserId = selectedProfile?.user_id;
    if (!viewedUserId || !token) return;

    (async () => {
      try {
        const res = await fetch(
          `${API}/account/pastExperiences?user_id=${viewedUserId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (!res.ok) {
          console.warn('/account/pastExperiences status', res.status);
          setItems([]);
          return;
        }
        const data = await res.json();
        setItems(Array.isArray(data) ? data : []);
      } catch (e) {
        console.warn('pastExperiences error:', e?.message || e);
        setItems([]);
      }
    })();
  }, [selectedProfile, token]);

  // Render each past experience card
  const renderItem = ({ item }) => {
    const createdRaw = item.created_at || item.createdAt || item.createdAtTs;
    const created = createdRaw ? new Date(createdRaw) : null;
    const createdStr = created && !isNaN(created) ? created.toLocaleDateString() : '';

    return (
      <View
        style={[
          styles.card,
          {
            backgroundColor: isDarkTheme ? '#111' : '#fff',
            borderColor: isDarkTheme ? '#fff' : '#000',
            borderWidth: 1,
            marginVertical: 8,
            borderRadius: 10,
            padding: 12,
          },
        ]}
      >
        <Text
          style={{
            color: isDarkTheme ? '#fff' : '#000',
            fontWeight: '700',
            fontSize: 16,
          }}
        >
          {item.trip_name}
        </Text>

        {!!createdStr && (
          <Text
            style={{
              color: isDarkTheme ? '#aaa' : '#555',
              fontSize: 12,
              marginTop: 4,
            }}
          >
            {createdStr}
          </Text>
        )}

        <Text
          style={{
            color: isDarkTheme ? '#fff' : '#000',
            marginTop: 6,
            lineHeight: 20,
          }}
        >
          {item.experience}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: isDarkTheme ? '#000' : '#fff' },
      ]}
    >
      <StatusBar
        barStyle={isDarkTheme ? 'light-content' : 'dark-content'}
        backgroundColor={isDarkTheme ? '#000' : '#fff'} // removed blue-gray background
      />

      {/* Header */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: isDarkTheme ? '#000' : '#fff',
            borderBottomColor: isDarkTheme ? '#fff' : '#000',
            borderBottomWidth: 1,
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 10,
            paddingHorizontal: 12,
          },
        ]}
      >
        <Pressable
          onPress={() =>
            setScreen(selectedProfile ? 'UserProfileView' : 'home')
          }
          style={({ pressed }) => [
            {
              backgroundColor: isDarkTheme ? '#fff' : '#000',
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
              color: isDarkTheme ? '#000' : '#fff',
              fontWeight: '600',
            }}
          >
            Back
          </Text>
        </Pressable>

        <Text
          style={{
            color: isDarkTheme ? '#fff' : '#000',
            fontWeight: '700',
            fontSize: 16,
          }}
        >
          Their Past Experiences
        </Text>
      </View>

      {/* List of Experiences */}
      <FlatList
        contentContainerStyle={{
          backgroundColor: isDarkTheme ? '#000' : '#fff',
          padding: 10,
          flexGrow: 1,
        }}
        data={items}
        keyExtractor={(item, idx) =>
          String(item.id ?? `${item.trip_id ?? 't'}-${item.created_at ?? idx}`)
        }
        ListEmptyComponent={
          <Text
            style={{
              color: isDarkTheme ? '#aaa' : '#666',
              textAlign: 'center',
              marginTop: 40,
              fontSize: 14,
            }}
          >
            They haven’t shared any experiences yet.
          </Text>
        }
        renderItem={renderItem}
      />
    </SafeAreaView>
  );
}
