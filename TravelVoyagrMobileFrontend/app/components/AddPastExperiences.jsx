// /app/components/AddPastExperiences.jsx
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useContext, useEffect, useState } from 'react';
import {
  FlatList,
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSelector } from 'react-redux';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
import { ScreenContext } from './App';
import styles from './styleSheets/AddPastExperiencesStyles';
import { useTheme } from './useTheme';

export default function AddPastExperiences() {
  const { setScreen } = useContext(ScreenContext);
  const { isDarkTheme } = useTheme();
  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API =
    Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  const [token, setToken] = useState(null);
  const [userId, setUserId] = useState(null);

  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [experience, setExperience] = useState('');

  const whiteCircle = {
    backgroundColor: '#fff',
    borderRadius: 50,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
  };

  // 1️⃣ Load token and user
  useEffect(() => {
    (async () => {
      const t = await AsyncStorage.getItem('sessionToken');
      if (!t) return;
      setToken(t);

      try {
        const res = await fetch(`${API}/auth/me`, {
          headers: { Authorization: `Bearer ${t}` },
        });
        if (res.ok) {
          const me = await res.json();
          setUserId(me.user_id);
        } else {
          console.warn('/auth/me failed with status', res.status);
        }
      } catch (e) {
        console.warn('/auth/me error:', e?.message || e);
      }
    })();
  }, []);

  // 2️⃣ Fetch trip suggestions
  useEffect(() => {
    if (!userId || query.length < 2) {
      setSuggestions([]);
      return;
    }
    const t = setTimeout(() => {
      const url = `${API}/account/completedTrips?user_id=${userId}&q=${encodeURIComponent(
        query
      )}`;
      fetch(url, {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      })
        .then((r) => r.json())
        .then(setSuggestions)
        .catch((e) =>
          console.warn('completedTrips error:', e?.message || e)
        );
    }, 200);
    return () => clearTimeout(t);
  }, [query, userId, token]);

  // 3️⃣ Save experience
  const handleSave = async () => {
    if (!selectedTrip?.trip_id || !experience.trim() || !token || !userId)
      return;

    try {
      const res = await fetch(`${API}/account/pastExperience`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          user_id: userId,
          trip_id: selectedTrip.trip_id,
          experience: experience.trim(),
        }),
      });
      if (!res.ok) {
        console.error('Save failed:', await res.text());
        return;
      }
      setScreen('manageAccount');
    } catch (e) {
      console.error('Save error:', e?.message || e);
    }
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
        backgroundColor={isDarkTheme ? '#000' : '#fff'} // Removed blue
      />

      {/* Header */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: isDarkTheme ? '#000' : '#fff',
            borderBottomColor: isDarkTheme ? '#fff' : '#000',
            borderBottomWidth: 1,
          },
        ]}
      >
        <Pressable
          onPress={() => setScreen('manageAccount')}
          style={({ pressed }) => [whiteCircle, pressed && { opacity: 0.7 }]}
        >
          <Ionicons name="arrow-back" size={22} color="#000" />
        </Pressable>
        <Text
          style={[
            styles.title,
            { color: isDarkTheme ? '#fff' : '#000', marginLeft: 10 },
          ]}
        >
          Add Past Experience
        </Text>
      </View>

      {/* Form */}
      <View style={styles.form}>
        <Text
          style={[styles.label, { color: isDarkTheme ? '#fff' : '#000' }]}
        >
          Trip name
        </Text>

        <TextInput
          value={selectedTrip ? selectedTrip.trip_name : query}
          onChangeText={(txt) => {
            setSelectedTrip(null);
            setQuery(txt);
          }}
          placeholder="Start typing…"
          placeholderTextColor={isDarkTheme ? '#aaa' : '#666'}
          style={[
            styles.input,
            {
              backgroundColor: isDarkTheme ? '#111' : '#fff',
              color: isDarkTheme ? '#fff' : '#000',
              borderColor: isDarkTheme ? '#fff' : '#000',
              borderWidth: 1,
            },
          ]}
        />

        {selectedTrip && (
          <View style={styles.chipRow}>
            <View
              style={[
                styles.chip,
                {
                  backgroundColor: isDarkTheme ? '#fff' : '#000',
                  borderColor: isDarkTheme ? '#fff' : '#000',
                  borderWidth: 1,
                },
              ]}
            >
              <Text
                style={{
                  color: isDarkTheme ? '#000' : '#fff',
                  fontWeight: '600',
                }}
              >
                {selectedTrip.trip_name}
              </Text>
            </View>
          </View>
        )}

        {!selectedTrip && suggestions.length > 0 && (
          <FlatList
            style={[
              styles.suggestions,
              {
                backgroundColor: isDarkTheme ? '#111' : '#fff',
                borderColor: isDarkTheme ? '#fff' : '#000',
                borderWidth: 1,
              },
            ]}
            data={suggestions}
            keyExtractor={(i) => String(i.trip_id)}
            renderItem={({ item }) => (
              <Pressable
                style={({ pressed }) => [
                  styles.suggestionItem,
                  {
                    borderBottomColor: isDarkTheme ? '#fff' : '#000',
                    borderBottomWidth: 1,
                    backgroundColor: pressed
                      ? isDarkTheme
                        ? '#222'
                        : '#eee'
                      : 'transparent',
                  },
                ]}
                onPress={() => {
                  setSelectedTrip(item);
                  setQuery(item.trip_name);
                  setSuggestions([]);
                }}
              >
                <Text
                  style={{
                    color: isDarkTheme ? '#fff' : '#000',
                    paddingVertical: 6,
                  }}
                >
                  {item.trip_name}
                </Text>
              </Pressable>
            )}
          />
        )}

        <Text
          style={[styles.label, { color: isDarkTheme ? '#fff' : '#000' }]}
        >
          Your experience
        </Text>

        <TextInput
          value={experience}
          onChangeText={setExperience}
          placeholder="Describe what happened…"
          placeholderTextColor={isDarkTheme ? '#aaa' : '#666'}
          multiline
          style={[
            styles.textArea,
            {
              backgroundColor: isDarkTheme ? '#111' : '#fff',
              color: isDarkTheme ? '#fff' : '#000',
              borderColor: isDarkTheme ? '#fff' : '#000',
              borderWidth: 1,
            },
          ]}
        />

        <Pressable
          style={({ pressed }) => [
            styles.saveButton,
            {
              backgroundColor: isDarkTheme ? '#fff' : '#000',
              borderRadius: 12,
              borderWidth: 1,
              borderColor: isDarkTheme ? '#fff' : '#000',
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          onPress={handleSave}
        >
          <Text
            style={{
              color: isDarkTheme ? '#000' : '#fff',
              fontWeight: '700',
              fontSize: 16,
            }}
          >
            Save Experience
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
