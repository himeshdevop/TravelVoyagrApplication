// app/components/SearchFragment.jsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useContext, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedSearchUser } from '../../redux/selectedSearchUser';
import { setTripId } from '../../redux/selectedTripSlice';
import { setPage } from '../../redux/tripPrevPageSlice';
import { ScreenContext } from './App';
import HomeTaskBar from './HomeTaskBar';
import recStyles from './styleSheets/RecommendedTripsStyles';
import styles from './styleSheets/SearchFragmentStyles';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';

export default function SearchFragment() {
  const { setScreen } = useContext(ScreenContext);
  const dispatch = useDispatch();

  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState('trips');

  // trips state
  const [rawTrips, setRawTrips] = useState([]);
  const [tripsList, setTripsList] = useState([]);
  const [lastTripId, setLastTripId] = useState(null);
  const [loadingTrips, setLoadingTrips] = useState(false);

  // users state
  const [rawUsers, setRawUsers] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [lastUserId, setLastUserId] = useState(null);
  const [loadingUsers, setLoadingUsers] = useState(false);

  // enriched users
  const [displayUsers, setDisplayUsers] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [brokenImages, setBrokenImages] = useState(new Set());

  // blockers: users who blocked ME (we must not see them)
  const [myBlockers, setMyBlockers] = useState([]);

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API_BASE_URL =
    Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  // helper: check hideProfilePicture
  const checkHide = async (token, otherId) => {
    try {
      const res = await fetch(`${API_BASE_URL}/mutual/hideProfilePicture`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ user_id: otherId }),
      });
      if (!res.ok) return false;
      const json = await res.json();
      if (json === 1) return true; // hidden for everyone
      if (Array.isArray(json) && !json.includes(currentUserId)) {
        return true; // hidden from us (not mutual)
      }
    } catch {
      /* ignore */
    }
    return false;
  };

  // load current user ID + who blocked me
  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('sessionToken');
      if (!token) return;

      const res = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const me = await res.json();
        setCurrentUserId(me.user_id);

        try {
          const bRes = await fetch(`${API_BASE_URL}/mutual/blockers/me`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (bRes.ok) {
            const data = await bRes.json();
            setMyBlockers(Array.isArray(data.blockers) ? data.blockers.map(String) : []);
          } else {
            setMyBlockers([]);
          }
        } catch {
          setMyBlockers([]);
        }
      }
    })();
  }, []);

  // fetch a page of trips
  const fetchTrips = async (initial = false) => {
    if (loadingTrips) return;
    setLoadingTrips(true);
    try {
      const params = new URLSearchParams({ limit: 4 });
      if (!initial && lastTripId) params.append('lastId', lastTripId);
      const res = await fetch(`${API_BASE_URL}/trips?${params.toString()}`);
      const data = await res.json();
      setRawTrips(r => (initial ? data : [...r, ...data]));
      if (!query.trim()) {
        setTripsList(initial ? data : [...tripsList, ...data]);
      }
      if (data.length) {
        setLastTripId(data[data.length - 1].trip_id);
      }
    } catch (err) {
      console.error('Failed to fetch trips', err);
    } finally {
      setLoadingTrips(false);
    }
  };

  // ✅ Local trip search — filter by destination_city only
  const searchTrips = term => {
    if (!term.trim()) {
      setTripsList(rawTrips);
      return;
    }

    const filtered = rawTrips.filter(t =>
      t.destination_city?.toLowerCase().includes(term.toLowerCase())
    );
    setTripsList(filtered);
  };

  // fetch users (exclude users who blocked me)
  const fetchUsers = async initial => {
    if (loadingUsers) return;
    setLoadingUsers(true);
    try {
      const params = new URLSearchParams({ limit: 4 });
      if (!initial && lastUserId) params.append('lastId', lastUserId);
      const res = await fetch(`${API_BASE_URL}/mutual/users?${params.toString()}`);
      const data = await res.json();

      const filteredIncoming = data.filter(u => !myBlockers.includes(String(u.user_id)));
      setRawUsers(u => (initial ? filteredIncoming : [...u, ...filteredIncoming]));
      if (!query.trim()) {
        setUsersList(initial ? filteredIncoming : [...usersList, ...filteredIncoming]);
      }
      if (filteredIncoming.length) setLastUserId(filteredIncoming[filteredIncoming.length - 1].id);
    } catch (err) {
      console.error('Failed to fetch users', err);
    } finally {
      setLoadingUsers(false);
    }
  };

  // search users (exclude users who blocked me)
  const searchUsers = async term => {
    setLoadingUsers(true);
    try {
      const exclude = rawUsers.map(u => u.id).join(',');
      const params = new URLSearchParams({ query: term, excludeIds: exclude, limit: 5 });
      const res = await fetch(`${API_BASE_URL}/mutual/users/search?${params.toString()}`);
      const data = await res.json();

      const termLc = term.toLowerCase();
      const localHits = rawUsers.filter(u =>
        u.username.toLowerCase().includes(termLc) ||
        `${u.first_name} ${u.last_name}`.toLowerCase().includes(termLc)
      );

      const localFiltered  = localHits.filter(u => !myBlockers.includes(String(u.user_id)));
      const remoteFiltered = data.filter(d => !myBlockers.includes(String(d.user_id)));

      const merged = [
        ...localFiltered,
        ...remoteFiltered.filter(d => !localFiltered.some(l => l.id === d.id)),
      ];
      setUsersList(merged);
    } catch (err) {
      console.error('User search failed', err);
    } finally {
      setLoadingUsers(false);
    }
  };

  const handleSearch = () => {
    if (!query.trim()) return;
    if (activeTab === 'trips') searchTrips(query);
    else searchUsers(query);
  };

  // reload on tab change
  useEffect(() => {
    setQuery('');
    if (activeTab === 'trips') {
      setRawTrips([]); setTripsList([]); setLastTripId(null);
      fetchTrips(true);
    } else {
      setRawUsers([]); setUsersList([]); setLastUserId(null);
      fetchUsers(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  // enrich users for display
  useEffect(() => {
    if (activeTab !== 'people' || !currentUserId) {
      setDisplayUsers(usersList);
      return;
    }
    (async () => {
      const token = await AsyncStorage.getItem('sessionToken');

      const base = usersList.filter(
        u => u.user_id !== currentUserId && !myBlockers.includes(String(u.user_id))
      );

      const enriched = await Promise.all(
        base.map(async u => {
          let pic = null;
          try {
            const detRes = await fetch(
              `${API_BASE_URL}/account/details?user_id=${u.user_id}`,
              { headers: { Authorization: `Bearer ${token}` } }
            );
            if (detRes.ok) {
              const det = await detRes.json();
              pic = det.profile_picture;
            }
          } catch { /* ignore */ }
          const hide = token ? await checkHide(token, u.user_id) : false;
          return { ...u, profile_picture: pic, hidePicture: hide };
        })
      );
      setDisplayUsers(enriched);
    })();
  }, [usersList, currentUserId, myBlockers, activeTab]);

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
      <SafeAreaView style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <Pressable
            style={({ pressed }) => [styles.backBtn, pressed && styles.backBtnPressed]}
            onPress={() => setScreen('home')}
          >
            <Text style={styles.backTxt}>‹</Text>
          </Pressable>
          <Text style={styles.title}>Search</Text>
        </View>

        {/* SEARCH ROW */}
        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            value={query}
            onChangeText={text => {
              setQuery(text);
              if (activeTab === 'trips') searchTrips(text); // instant filtering
            }}
            placeholder={
              activeTab === 'trips'
                ? 'Type a destination city…'
                : 'Search people by name or username…'
            }
          />
          <Pressable
            style={({ pressed }) => [styles.searchBtn, pressed && styles.searchBtnPressed]}
            onPress={handleSearch}
          >
            <Text style={styles.searchBtnTxt}>Search</Text>
          </Pressable>
        </View>

        {/* TABS */}
        <View style={styles.tabsRow}>
          {['trips', 'people'].map(tab => (
            <Pressable
              key={tab}
              style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabTxt, activeTab === tab && styles.tabTxtActive]}>
                {tab === 'trips' ? 'Trips' : 'People'}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* RESULTS */}
        <ScrollView contentContainerStyle={styles.results}>
          {activeTab === 'trips' ? (
            <>
              {tripsList.map(trip => (
                <TouchableOpacity
                  key={trip.trip_id}
                  style={recStyles.tripContainer}
                  onPress={() => {
                    dispatch(setPage('searchFragment'));
                    dispatch(setTripId(trip.trip_id));
                    setScreen('detailedTrip');
                  }}
                >
                  <View style={recStyles.headerRow}>
                    <Text style={recStyles.locationText}>
                      {trip.destination_city}
                    </Text>
                    <View style={recStyles.participantContainer}>
                      <Image
                        source={require('../icons/userAvatar.png')}
                        style={recStyles.avatarIcon}
                      />
                      <Text style={recStyles.participantText}>
                        {Array.isArray(trip.trip_participants)
                          ? trip.trip_participants.length
                          : 0}
                      </Text>
                    </View>
                  </View>

                  {trip.images?.[0] ? (
                    <Image
                      source={{ uri: `${API_BASE_URL}/trips/images/${trip.images[0]}` }}
                      style={recStyles.tripImage}
                    />
                  ) : (
                    <View style={[recStyles.tripImage, { backgroundColor: '#ddd' }]} />
                  )}

                  <Text style={recStyles.descriptionText} numberOfLines={2}>
                    {trip.trip_description}
                  </Text>
                </TouchableOpacity>
              ))}
              {loadingTrips && <ActivityIndicator style={{ margin: 16 }} />}
              {!loadingTrips && !query.trim() && tripsList.length > 0 && (
                <Pressable style={styles.moreBtn} onPress={() => fetchTrips(false)}>
                  <Text style={styles.moreTxt}>More</Text>
                </Pressable>
              )}
            </>
          ) : (
            <>
              {displayUsers
                .filter(u =>
                  u.user_id !== currentUserId &&
                  !myBlockers.includes(String(u.user_id))
                )
                .map(u => {
                  const show =
                    u.profile_picture && !u.hidePicture && !brokenImages.has(u.user_id);
                  return (
                    <TouchableOpacity
                      key={u.user_id}
                      style={styles.userCard}
                      onPress={() => {
                        dispatch(setSelectedSearchUser(u));
                        setScreen('UserProfileView');
                      }}
                    >
                      {show ? (
                        <Image
                          source={{
                            uri: `${API_BASE_URL}/account/profileImage/${u.profile_picture}`,
                          }}
                          style={styles.profileImage}
                          onError={() =>
                            setBrokenImages(prev => new Set(prev).add(u.user_id))
                          }
                        />
                      ) : (
                        <Image
                          source={require('../icons/userAvatar.png')}
                          style={styles.profileImage}
                        />
                      )}
                      <View style={styles.userInfo}>
                        <Text style={styles.userName}>{u.username}</Text>
                        <Text style={styles.userFullName}>
                          {u.first_name} {u.last_name}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              {loadingUsers && <ActivityIndicator style={{ margin: 16 }} />}
              {!loadingUsers && !query.trim() && usersList.length > 0 && (
                <Pressable style={styles.moreBtn} onPress={() => fetchUsers(false)}>
                  <Text style={styles.moreTxt}>More</Text>
                </Pressable>
              )}
            </>
          )}
        </ScrollView>

        <HomeTaskBar />
      </SafeAreaView>
    </>
  );
}
