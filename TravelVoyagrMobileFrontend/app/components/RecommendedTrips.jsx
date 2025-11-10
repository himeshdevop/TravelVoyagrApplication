import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useContext, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Platform,
  SafeAreaView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
import { setTripId } from '../../redux/selectedTripSlice';
import { setPage } from '../../redux/tripPrevPageSlice';
import { ScreenContext } from './App';
import styles from './styleSheets/RecommendedTripsStyles';
import { useTheme } from './useTheme';

export default function RecommendedTrips() {
  const { setScreen } = useContext(ScreenContext);
  const dispatch = useDispatch();
  const { theme } = useTheme();

  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API_BASE_URL =
    Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  useEffect(() => {
    (async () => {
      try {
        const token = await AsyncStorage.getItem('sessionToken');
        if (!token) {
          Alert.alert('Error', 'Please log in to see recommendations.');
          setLoading(false);
          return;
        }

        const meRes = await fetch(`${API_BASE_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!meRes.ok) throw new Error('Failed to fetch user');
        const me = await meRes.json();
        const userId = me.user_id;

        const recRes = await fetch(
          `${API_BASE_URL}/mltrips/recommend/${userId}?topK=5`
        );
        if (!recRes.ok) throw new Error('Failed to load recommendations');
        const recs = await recRes.json();

        const detailed = await Promise.all(
          recs.map(async (rec) => {
            const tripRes = await fetch(`${API_BASE_URL}/trips/${rec.tripId}`);
            if (!tripRes.ok) throw new Error('Failed to load trip');
            const trip = await tripRes.json();

            const images = Array.isArray(trip.images)
              ? trip.images
              : JSON.parse(trip.images || '[]');

            const parts = Array.isArray(trip.trip_participants)
              ? trip.trip_participants
              : JSON.parse(trip.trip_participants || '[]');

            return {
              tripId: rec.tripId,
              location: trip.destination_city,
              numberOfMembers: parts.length,
              imageUri: images[0]
                ? `${API_BASE_URL}/trips/images/${images[0]}`
                : null,
              description: trip.trip_description,
              finalScore: rec.finalScore,
            };
          })
        );

        detailed.sort((a, b) => b.finalScore - a.finalScore);
        setRecommended(detailed);
      } catch (err) {
        console.error(err);
        Alert.alert('Error', err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const renderTrip = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.tripContainer,
        {
          backgroundColor: theme.isDark ? '#000' : '#fff',
          borderColor: theme.isDark ? '#fff' : '#ccc',
          borderWidth: 1,
        },
      ]}
      onPress={() => {
        dispatch(setPage('home'));
        dispatch(setTripId(item.tripId));
        setScreen('detailedTrip');
      }}
    >
      <View
        style={[
          styles.headerRow,
          {
            borderBottomColor: theme.isDark ? '#fff' : '#e6e6e6',
            borderBottomWidth: 1,
          },
        ]}
      >
        <Text
          style={[
            styles.locationText,
            { color: theme.isDark ? '#fff' : '#000' },
          ]}
        >
          {item.location}
        </Text>
        <View style={styles.participantContainer}>
          {/* Keep black avatar icon as-is */}
          <Image
            source={require('../icons/userAvatar.png')}
            style={styles.avatarIcon}
          />
          <Text
            style={[
              styles.participantText,
              { color: theme.isDark ? '#fff' : '#000' },
            ]}
          >
            {item.numberOfMembers}
          </Text>
        </View>
      </View>

      {item.imageUri ? (
        <Image
          source={{ uri: item.imageUri }}
          style={[
            styles.tripImage,
            {
              borderColor: theme.isDark ? '#fff' : '#ddd',
              borderWidth: 1,
            },
          ]}
        />
      ) : (
        <View
          style={[
            styles.tripImage,
            {
              backgroundColor: theme.isDark ? '#111' : '#ddd',
              borderColor: theme.isDark ? '#fff' : '#ddd',
              borderWidth: 1,
            },
          ]}
        />
      )}

      <Text
        style={[
          styles.descriptionText,
          { color: theme.isDark ? '#fff' : '#000' },
        ]}
        numberOfLines={2}
      >
        {item.description}
      </Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView
        style={[
          styles.listContainer,
          {
            backgroundColor: theme.isDark ? '#000' : '#fff',
            borderColor: theme.isDark ? '#fff' : 'transparent',
            borderWidth: theme.isDark ? 1 : 0,
          },
        ]}
      >
        <StatusBar
          barStyle={theme.isDark ? 'light-content' : 'dark-content'}
          backgroundColor={theme.isDark ? '#000' : '#fff'}
        />
        <ActivityIndicator
          style={{ marginTop: 40 }}
          color={theme.isDark ? '#fff' : '#000'}
        />
      </SafeAreaView>
    );
  }

  return (
    <FlatList
      data={recommended}
      keyExtractor={(item) => item.tripId}
      renderItem={renderTrip}
      contentContainerStyle={[
        styles.listContainer,
        {
          backgroundColor: theme.isDark ? '#000' : '#fff',
          borderColor: theme.isDark ? '#fff' : '#ddd',
          borderWidth: theme.isDark ? 1 : 0,
        },
      ]}
      ListEmptyComponent={
        <Text
          style={{
            textAlign: 'center',
            marginTop: 20,
            color: theme.isDark ? '#fff' : '#000',
          }}
        >
          No recommendations available.
        </Text>
      }
    />
  );
}
