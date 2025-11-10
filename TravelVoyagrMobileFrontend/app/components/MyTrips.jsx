// app/components/MyTrips.jsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useContext, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Platform,
  SafeAreaView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
import { setTripId } from '../../redux/selectedTripSlice';
import { setPage } from '../../redux/tripPrevPageSlice'; // import new action
import { ScreenContext } from './App';
import styles from './styleSheets/MyTripsStyles';


export default function MyTrips() {
  const { setScreen } = useContext(ScreenContext);
  const dispatch = useDispatch();

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API_BASE_URL =
    Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;
    
  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('sessionToken');
      if (!token) {
        Alert.alert('Error', 'Not logged in');
        setLoading(false);
        return;
      }

      try {
        // 1) Get current user_id
        const meRes = await fetch(`${API_BASE_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!meRes.ok) throw new Error('Failed to fetch user');
        const me = await meRes.json();

        // 2) Fetch joined trips via POST
        const joinedRes = await fetch(`${API_BASE_URL}/trips/joined`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ user_id: me.user_id }),
        });
        if (!joinedRes.ok) throw new Error('Failed to load joined trips');
        const data = await joinedRes.json();

        // 3) Normalize JSON columns
        const norm = data.map((t) => {
          const images = Array.isArray(t.images)
            ? t.images
            : JSON.parse(t.images || '[]');
          const parts = Array.isArray(t.trip_participants)
            ? t.trip_participants
            : JSON.parse(t.trip_participants || '[]');
          const display_title = t.destination_city;
          return { ...t, images, parts, display_title };
        });

        setTrips(norm);
      } catch (err) {
        console.error(err);
        Alert.alert('Error', err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.tripContainer}
      onPress={() => {
        dispatch(setPage('myTrips'));          // record that we came from MyTrips
        dispatch(setTripId(item.trip_id));
        setScreen('detailedTrip');
      }}
    >
      <View style={styles.headerRow}>
        <Text style={styles.locationText}>
          {item.display_title}
        </Text>
        <View style={styles.participantContainer}>
          <Image
            source={require('../icons/userAvatar.png')}
            style={styles.avatarIcon}
          />
          <Text style={styles.participantText}>
            {item.parts.length}
          </Text>
        </View>
      </View>

      {item.images.length > 0 ? (
        <Image
          source={{ uri: `${API_BASE_URL}/trips/images/${item.images[0]}` }}
          style={styles.tripImage}
        />
      ) : (
        <View style={[styles.tripImage, { backgroundColor: '#ddd' }]} />
      )}

      <Text style={styles.descriptionText} numberOfLines={2}>
        {item.trip_description}
      </Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.safeContainer}>
        <ActivityIndicator style={{ marginTop: 40 }} />
      </SafeAreaView>
    );
  }

const q = search.trim().toLowerCase();
const visibleTrips = q
    ? trips.filter(t =>
        (t.destination_city || t.display_title || '')
          .toLowerCase()
          .includes(q)
      )
    : trips;

  return (
    <SafeAreaView style={styles.safeContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>My Trips</Text>
      </View>

            {/* Search bar */}
      <View style={{ paddingHorizontal: 16, marginBottom: 8 }}>
        <TextInput
         value={search}
         onChangeText={setSearch}
          placeholder="Search by city…"
          autoCorrect={false}
          autoCapitalize="none"
          style={{
            height: 42,
            borderWidth: 1,
            borderColor: '#ddd',
            borderRadius: 10,
            paddingHorizontal: 12,
            backgroundColor: '#fff',
          }}
        />
     </View>

      <FlatList
        data={visibleTrips}
        keyExtractor={(item) => item.trip_id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 20 }}>
            You haven’t joined any trips yet.
          </Text>
        }
      />

      <View style={styles.taskBarContainer}>
        <TouchableOpacity onPress={() => setScreen('home')}>
          <Image
            source={require('../icons/HomeIcon.png')}
            style={styles.homeIcon}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}


