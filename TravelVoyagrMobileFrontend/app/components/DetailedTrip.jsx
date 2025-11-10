// app/components/DetailedTrip.jsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useContext, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedSearchUser } from '../../redux/selectedSearchUser';
import { setTripID, setUserID } from '../../redux/selectedTripChatSlice';
import { clearTripId } from '../../redux/selectedTripSlice';
import { ScreenContext } from './App';
import styles from './styleSheets/DetailedTripStyles';

import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';

import * as Location from 'expo-location';
import { useRef } from 'react';
import MapView, { Marker } from 'react-native-maps';

export default function DetailedTrip() {
  const { setScreen } = useContext(ScreenContext);
  const dispatch = useDispatch();
  const tripId = useSelector((state) => state.selectedTrip.tripId);
  const prevPage = useSelector((state) => state.tripPrevPage.page) || 'home';

  const backendBaseUrl = useSelector(selectBackendBaseUrl);


  const API_BASE_URL =
    Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  const [trip, setTrip] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [reqUsers, setReqUsers] = useState([]);
  const [participantIds, setParticipantIds] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [showRequests, setShowRequests] = useState(false);

  // NEW: image preview modal
  const [previewUri, setPreviewUri] = useState(null);


  //for live location feature
  const [token, setToken] = useState(null);
  const [shareEnabled, setShareEnabled] = useState(false);
  const [pinging, setPinging] = useState(false);
  const pingTimerRef = useRef(null);

  const [liveInfo, setLiveInfo] = useState({ enabled: false, lat: null, lng: null, at: null });
  const [loadingLive, setLoadingLive] = useState(false);
  const [showLiveMap, setShowLiveMap] = useState(false);

  const onlyDate = (s) => {
    if (!s || typeof s !== 'string') return s || '';
    if (s.includes('T')) return s.split('T')[0];
    if (s.includes(' ')) return s.split(' ')[0];
    return s;
  };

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
      if (json === 1) return true;
      if (Array.isArray(json) && !json.includes(currentUserId)) {
        return true;
      }
    } catch { }
    return false;
  };

  useEffect(() => {
    (async () => {
      const tok = await AsyncStorage.getItem('sessionToken'); //changed to tok
      if (!tok) return;
      setToken(tok);
      const res = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${tok}` },
      });
      if (!res.ok) return;
      const me = await res.json();
      setCurrentUserId(me.user_id);
    })();
  }, []);

  useEffect(() => {
    if (!tripId) {
      setScreen(prevPage);
      return;
    }
    (async () => {
      setLoading(true);
      try {
        const token = await AsyncStorage.getItem('sessionToken');
        const res = await fetch(`${API_BASE_URL}/trips/${tripId}`);
        if (!res.ok) throw new Error(res.status);
        const data = await res.json();

        const images = Array.isArray(data.images)
          ? data.images
          : JSON.parse(data.images || '[]');
        const parts = Array.isArray(data.trip_participants)
          ? data.trip_participants
          : JSON.parse(data.trip_participants || '[]');
        const reqs = Array.isArray(data.user_requests)
          ? data.user_requests
          : JSON.parse(data.user_requests || '[]');

        setTrip({ ...data, images });
        setParticipantIds(parts);
        setRequests(reqs);

        const partDetails = await Promise.all(
          parts.map(async (uid) => {
            let det = null;
            try {
              const r = await fetch(
                `${API_BASE_URL}/account/details?user_id=${uid}`
              );
              if (r.ok) det = await r.json();
            } catch { }
            if (!det) return null;
            const hide = token ? await checkHide(token, uid) : false;
            return { ...det, hidePicture: hide };
          })
        );
        setParticipants(partDetails.filter(Boolean));

        const reqDetails = await Promise.all(
          reqs.map(async (uid) => {
            let det = null;
            try {
              const r = await fetch(
                `${API_BASE_URL}/account/details?user_id=${uid}`
              );
              if (r.ok) det = await r.json();
            } catch { }
            if (!det) return null;
            const hide = token ? await checkHide(token, uid) : false;
            return { ...det, hidePicture: hide };
          })
        );
        setReqUsers(reqDetails.filter(Boolean));
      } catch (e) {
        console.error(e);
        Alert.alert('Error', 'Couldn’t load trip');
      } finally {
        setLoading(false);
      }
    })();
  }, [tripId, currentUserId]);

  const handleRequest = async () => {
    const token = await AsyncStorage.getItem('sessionToken');
    const res = await fetch(`${API_BASE_URL}/trips/${tripId}/request`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ user_id: currentUserId }),
    });
    if (!res.ok) return Alert.alert('Error', 'Couldn’t send request');
    const { user_requests } = await res.json();
    setRequests(user_requests);
    const you = await fetch(
      `${API_BASE_URL}/account/details?user_id=${currentUserId}`
    ).then((r) => (r.ok ? r.json() : null));
    if (you) setReqUsers((u) => [...u, you]);
  };

  const doCancelRequest = async () => {
    const token = await AsyncStorage.getItem('sessionToken');
    const res = await fetch(
      `${API_BASE_URL}/trips/${tripId}/cancel-request`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ user_id: currentUserId }),
      }
    );
    if (!res.ok) {
      Alert.alert('Error', 'Couldn’t cancel request');
      return;
    }
    const { user_requests } = await res.json();
    setRequests(user_requests);
    setReqUsers((u) => u.filter((u0) => u0.user_id !== currentUserId));
  };

  const doLeaveTrip = async () => {
    const token = await AsyncStorage.getItem('sessionToken');
    const res = await fetch(`${API_BASE_URL}/trips/${tripId}/leave`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ user_id: currentUserId }),
    });
    if (!res.ok) {
      Alert.alert('Error', 'Couldn’t leave trip');
      return;
    }
    const { trip_participants } = await res.json();
    setParticipantIds(trip_participants);
    setParticipants((p) => p.filter((u) => u.user_id !== currentUserId));
  };
  const handleLeaveTrip = () => {
    if (Platform.OS === 'web') {
      doLeaveTrip();
      return;
    }
    Alert.alert('Leave Trip', 'Are you sure you want to leave this trip?', [
      { text: 'No', style: 'cancel' },
      { text: 'Yes', style: 'destructive', onPress: doLeaveTrip },
    ]);
  };

  const handleAccept = async (userId) => {
    const token = await AsyncStorage.getItem('sessionToken');
    const res = await fetch(
      `${API_BASE_URL}/trips/${tripId}/accept-request`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ user_id: userId }),
      }
    );
    if (!res.ok) return Alert.alert('Error', 'Couldn’t accept request');
    const { user_requests, trip_participants } = await res.json();
    setRequests(user_requests);
    setReqUsers((u) => u.filter((u0) => u0.user_id !== userId));
    setParticipantIds(trip_participants);
    const accepted = reqUsers.find((u) => u.user_id === userId);
    if (accepted) setParticipants((p) => [...p, accepted]);
  };

  const doDeleteTrip = async () => {
    const token = await AsyncStorage.getItem('sessionToken');
    const res = await fetch(`${API_BASE_URL}/trips/${tripId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      return Alert.alert('Error', 'Couldn’t delete trip');
    }
    dispatch(clearTripId());
    setScreen(prevPage);
  };
  const handleDelete = () => {
    if (Platform.OS === 'web') {
      doDeleteTrip();
      return;
    }
    Alert.alert(
      'Delete Trip',
      'This will remove the trip for everyone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: doDeleteTrip },
      ]
    );
  };

  const doCompleteTrip = async () => {
    const token = await AsyncStorage.getItem('sessionToken');
    const res = await fetch(`${API_BASE_URL}/trips/${tripId}/complete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    if (res.ok) {
      dispatch(clearTripId());
      setScreen(prevPage);
    } else {
      const err = await res.json();
      Alert.alert('Error', err.error || 'Couldn’t complete trip');
    }
  };
  const handleCompleteTrip = () => {
    if (Platform.OS === 'web') {
      if (
        window.confirm(
          'Mark this trip as completed? This action cannot be undone.'
        )
      ) {
        doCompleteTrip();
      }
      return;
    }
    Alert.alert(
      'Complete Trip',
      'Mark this trip as completed? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Complete', style: 'destructive', onPress: doCompleteTrip },
      ]
    );
  };

  const handleChat = () => {
    dispatch(setTripID(tripId));
    dispatch(setUserID(currentUserId));
    setScreen('tripChat');
  };

  const handleEditTrip = () => {
    setScreen('editTrip');
  };

  //LIVE LOCATION FEATURE
  useEffect(() => {
    if (!tripId || !token) return;
    let mounted = true;
    (async () => {
      try {
        const r = await fetch(`${API_BASE_URL}/trips/${tripId}`);
        const t = await r.json();
        if (mounted) setShareEnabled(Number(t.share_location) === 1);
        await refreshLive(tripId);
      } catch { }
    })();
    return () => { mounted = false; stopPinging(); };
  }, [tripId, token]);

  useEffect(() => {
    if (!tripId || !token || !currentUserId) return;
    if (participantIds.includes(currentUserId)) {
      refreshLive(tripId);
    }
  }, [participantIds, token, tripId, currentUserId]);

  async function refreshLive(id = tripId) {
    try {
      setLoadingLive(true);
      const r = await fetch(`${API_BASE_URL}/trips/${id}/live`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (r.status === 401 || r.status === 403) {
        setLiveInfo({ enabled: false });
        return;
      }
      const j = await r.json();
      setLiveInfo(j);
    } catch { } finally {
      setLoadingLive(false);
    }
  }

  async function toggleShare(next) {
    try {
      // optimistic UI
      setShareEnabled(next);

      const res = await fetch(`${API_BASE_URL}/trips/${tripId}/share`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ share: next }),
      });

      if (!res.ok) {
        setShareEnabled(s => !s);
        return;
      }

      if (next) {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setShareEnabled(false);
          return;
        }
        startPinging();
      } else {
        stopPinging();
      }
    } catch {
      setShareEnabled(s => !s);
    }
  }

  function startPinging() {
    if (pingTimerRef.current) return;
    setPinging(true);
    pingTimerRef.current = setInterval(async () => {
      try {
        const pos = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
          mayShowUserSettingsDialog: false,
        });
        await fetch(`${API_BASE_URL}/trips/${tripId}/ping`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            accuracy_m: pos.coords.accuracy ?? null,
            heading_deg: pos.coords.heading ?? null,
            speed_mps: pos.coords.speed ?? null,
          }),
        });
      } catch { }
    }, 8000); // every ~8s
  }

  function stopPinging() {
    if (pingTimerRef.current) {
      clearInterval(pingTimerRef.current);
      pingTimerRef.current = null;
    }
    setPinging(false);
  }

  useEffect(() => {
    if (!showLiveMap || !tripId) return;
    const id = setInterval(() => refreshLive(tripId), 10000);
    refreshLive(tripId);
    return () => clearInterval(id);
  }, [showLiveMap, tripId]);

  //useEffect(() => () => stopPinging(), []);



  if (loading || !trip) {
    return (
      <SafeAreaView style={styles.loader}>
        <ActivityIndicator />
      </SafeAreaView>
    );
  }

  const label = { fontSize: 16, fontWeight: '500', marginTop: 12 };
  const value = { fontSize: 16, marginTop: 4 };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => {
          dispatch(clearTripId());
          setScreen(prevPage);
        }}
      >
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{trip.trip_name}</Text>
        <Text style={styles.subTitle}>{trip.destination_city}</Text>

        {/* Created At (date only) */}
        <Text style={styles.fieldLabel}>Created At</Text>
        <View style={styles.fieldContainer}>
          <Text style={styles.fieldValue}>{onlyDate(trip.created_at)}</Text>
        </View>

        {/* Core Details */}
        <Text style={styles.fieldLabel}>Trip Type</Text>
        <View style={styles.fieldContainer}>
          <Text style={value}>
            {Array.isArray(trip.trip_type)
              ? trip.trip_type.join(', ')
              : trip.trip_type}
          </Text>
        </View>

        <Text style={styles.fieldLabel}>Description</Text>
        <View style={styles.fieldContainer}>
          <Text style={value}>{trip.trip_description}</Text>
        </View>

        <Text style={styles.fieldLabel}>Start Date</Text>
        <View style={styles.fieldContainer}>
          <Text style={value}>{onlyDate(trip.starting_date)}</Text>
        </View>

        <Text style={styles.fieldLabel}>End Date</Text>
        <View style={styles.fieldContainer}>
          <Text style={value}>{onlyDate(trip.ending_date)}</Text>
        </View>

        {/* Photos */}
        {trip.images.length > 0 && (
          <>
            <Text style={styles.fieldLabel}>Photos</Text>
            <View style={styles.fieldContainer}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{ marginVertical: 12 }}
              >
                {trip.images.map((f, i) => {
                  const imgUri = `${API_BASE_URL}/trips/images/${f}`;
                  return (
                    <TouchableOpacity
                      key={i}
                      activeOpacity={0.85}
                      onPress={() => setPreviewUri(imgUri)}
                    >
                      <Image source={{ uri: imgUri }} style={styles.mainImage} />
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>
          </>
        )}

        {/* Itinerary */}
        {trip.trip_itenerary?.start && (
          <>
            <Text style={styles.fieldLabel}>Starting Location</Text>
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldValue}>{trip.trip_itenerary.start}</Text>
            </View>
          </>
        )}
        {trip.stops?.length > 0 && (
          <>
            <Text style={styles.fieldLabel}>Stops</Text>
            <View style={styles.fieldContainer}>
              {trip.stops.map((s, i) => (
                <Text key={i} style={value}>
                  • {s}
                </Text>
              ))}
            </View>
          </>
        )}
        {trip.trip_itenerary?.destination && (
          <>
            <Text style={styles.fieldLabel}>Final Destination</Text>
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldValue}>
                {trip.trip_itenerary.destination}
              </Text>
            </View>
          </>
        )}

        {/* Participants */}
        <Text style={styles.fieldLabel}>Participants ({participants.length})</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.participantsRow}
        >
          {participants.map((u) => (
            <TouchableOpacity
              key={u.user_id}
              style={styles.participantCard}
              onPress={() => {
                if (u.user_id !== currentUserId) {
                  dispatch(setSelectedSearchUser(u));
                  setScreen('UserProfileView');
                }
              }}
            >
              {u.hidePicture || !u.profile_picture ? (
                <Image
                  source={require('../icons/userAvatar.png')}
                  style={styles.participantImage}
                />
              ) : (
                <Image
                  source={{
                    uri: `${API_BASE_URL}/account/profileImage/${u.profile_picture}`,
                  }}
                  style={styles.participantImage}
                />
              )}
              <Text style={styles.participantName}>{u.username}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* LIVE LOCATION: Admin toggle UI (ADDED) */}
        {currentUserId === trip.trip_admin_id && (
          <View
            style={{
              marginTop: 12,
              padding: 12,
              borderRadius: 12,
              backgroundColor: '#fff',
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Text style={{ fontWeight: '700' }}>
                Share live location with participants
              </Text>
              <Switch
                value={shareEnabled}
                onValueChange={toggleShare}
                trackColor={{ true: '#4caf50' }}
              />
            </View>
            {shareEnabled && (
              <Text style={{ marginTop: 6, color: '#555' }}>
                {pinging ? 'Sharing now…' : 'Starting…'}
              </Text>
            )}
          </View>
        )}

        {/* Admin Controls */}
        {currentUserId === trip.trip_admin_id && (
          <>
            <TouchableOpacity
              style={styles.joinButton}
              onPress={() => setShowRequests((v) => !v)}
            >
              <Text style={styles.joinButtonText}>
                {showRequests ? 'Hide Requests' : 'View Requests'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.joinButton, { marginTop: 8 }]}
              onPress={handleEditTrip}
            >
              <Text style={styles.joinButtonText}>Edit Trip</Text>
            </TouchableOpacity>

            {showRequests && (
              <View style={{ marginTop: 12 }}>
                {reqUsers.map((u) => (
                  <View
                    key={u.user_id}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginBottom: 8,
                    }}
                  >
                    {u.hidePicture || !u.profile_picture ? (
                      <Image
                        source={require('../icons/userAvatar.png')}
                        style={styles.participantImage}
                      />
                    ) : (
                      <Image
                        source={{
                          uri: `${API_BASE_URL}/account/profileImage/${u.profile_picture}`,
                        }}
                        style={styles.participantImage}
                      />
                    )}
                    <Text style={[styles.participantName, { flex: 1 }]}>
                      {u.username}
                    </Text>
                    <TouchableOpacity
                      style={styles.joinButton}
                      onPress={() => handleAccept(u.user_id)}
                    >
                      <Text style={styles.joinButtonText}>Accept</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            <TouchableOpacity
              style={styles.destructiveButton}
              onPress={handleDelete}
            >
              <Text style={styles.destructiveButtonText}>Delete Trip</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.destructiveButton, { marginTop: 8 }]}
              onPress={handleCompleteTrip}
            >
              <Text style={styles.destructiveButtonText}>Complete Trip</Text>
            </TouchableOpacity>
          </>
        )}

        {/* LIVE LOCATION: Participant button (ADDED) */}
        {currentUserId !== trip.trip_admin_id && participantIds.includes(currentUserId) && (
          <View style={{ marginTop: 12, padding: 12, borderRadius: 12, backgroundColor: '#fff' }}>
            <Text style={{ fontWeight: '700', marginBottom: 8 }}>Admin live location</Text>
            <TouchableOpacity
              onPress={async () => {
                const { status } = await Location.requestForegroundPermissionsAsync();
                if (status !== 'granted') {
                  Alert.alert('Permission needed', 'Please allow location access to view the map.');
                  return;
                }
                await refreshLive();
                setShowLiveMap(true);
              }}
              disabled={!liveInfo.enabled}
              style={{
                backgroundColor: liveInfo.enabled ? '#1976d2' : '#9e9e9e',
                padding: 12, borderRadius: 10, alignItems: 'center',
              }}
            >
              <Text style={{ color: '#fff', fontWeight: '700' }}>
                {liveInfo.enabled ? 'View on Map' : 'Live location is disabled'}
              </Text>
            </TouchableOpacity>
            {loadingLive && <ActivityIndicator style={{ marginTop: 8 }} />}
          </View>
        )}

        {/* Non-admin Controls */}
        {currentUserId !== trip.trip_admin_id && (
          <View style={{ alignItems: 'center', marginTop: 16 }}>
            {participantIds.includes(currentUserId) ? (
              <TouchableOpacity
                style={styles.destructiveButton}
                onPress={handleLeaveTrip}
              >
                <Text style={styles.destructiveButtonText}>Leave Trip</Text>
              </TouchableOpacity>
            ) : requests.includes(currentUserId) ? (
              <TouchableOpacity
                style={styles.destructiveButton}
                onPress={doCancelRequest}
              >
                <Text style={styles.destructiveButtonText}>
                  Cancel Request
                </Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.joinButton}
                onPress={handleRequest}
              >
                <Text style={styles.joinButtonText}>
                  Request to Join
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* Trip Chat Button */}
        <View style={{ alignItems: 'center', marginVertical: 20 }}>
          <TouchableOpacity
            style={{
              backgroundColor: '#007AFF',
              paddingVertical: 10,
              paddingHorizontal: 20,
              borderRadius: 8,
            }}
            onPress={handleChat}
          >
            <Text style={{ color: 'white', fontSize: 16 }}>Trip Chat</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* LIVE LOCATION: Overlay map (ADDED) */}
      {showLiveMap && (
        <>
          <TouchableOpacity
            onPress={() => setShowLiveMap(false)}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 0,
              bottom: 0,
              backgroundColor: 'rgba(0,0,0,0.25)',
            }}
          />
          <View
            style={{
              position: 'absolute',
              left: 12,
              right: 12,
              top: 80,
              bottom: 40,
              backgroundColor: '#fff',
              borderRadius: 16,
              overflow: 'hidden',
              shadowColor: '#000',
              shadowOpacity: 0.2,
              shadowRadius: 12,
              elevation: 8,
            }}
          >
            <View
              style={{
                padding: 10,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Text style={{ fontWeight: '700' }}>Admin live location</Text>
              <TouchableOpacity onPress={() => setShowLiveMap(false)}>
                <Text style={{ fontWeight: '700', color: '#1976d2' }}>
                  Close
                </Text>
              </TouchableOpacity>
            </View>

            <View style={{ flex: 1 }}>
              <MapView
                style={{ flex: 1 }}
                initialRegion={{
                  latitude: 7.8731,
                  longitude: 80.7718,
                  latitudeDelta: 0.05,
                  longitudeDelta: 0.05,
                }}
              >
                <Marker
                  coordinate={{
                    latitude: 7.8731,
                    longitude: 80.7718,
                  }}
                  title={liveInfo.enabled ? 'Trip Admin' : 'Default Location'}
                  description={
                    liveInfo.enabled
                      ? 'Admin live position'
                      : 'Default location (no active share)'
                  }
                />
              </MapView>

              <Text style={{ padding: 10, textAlign: 'center', color: '#666' }}>
                {liveInfo.enabled
                  ? liveInfo.lat
                    ? `Updated: ${new Date(liveInfo.at).toLocaleString()}`
                    : 'Waiting for first ping…'
                  : 'Sharing is disabled by the admin'}
              </Text>
            </View>
          </View>
        </>
      )}


      {/* Full-screen image preview */}
      <Modal visible={showLiveMap} animationType="slide" transparent={false}>
        <SafeAreaView style={{ flex: 1 }}>
          <MapView
            style={{ flex: 1 }}
            initialRegion={{
              latitude: 7.8731,
              longitude: 80.7718,
              latitudeDelta: 0.05,
              longitudeDelta: 0.05,
            }}
            region={
              liveInfo?.lat && liveInfo?.lng
                ? {
                  latitude: Number(liveInfo.lat),
                  longitude: Number(liveInfo.lng),
                  latitudeDelta: 0.05,
                  longitudeDelta: 0.05,
                }
                : undefined
            }
          >
            <Marker
              coordinate={{
                latitude: Number(liveInfo?.lat) || 7.8731,
                longitude: Number(liveInfo?.lng) || 80.7718,
              }}
              title={liveInfo.enabled ? 'Trip Admin' : 'Default Location'}
              description={
                liveInfo.enabled
                  ? liveInfo.at
                    ? `Last updated: ${new Date(liveInfo.at).toLocaleString()}`
                    : 'Awaiting first ping...'
                  : 'Live sharing disabled'
              }
            />
          </MapView>



          <TouchableOpacity
            onPress={() => setShowLiveMap(false)}
            style={{
              position: 'absolute',
              top: 50,
              right: 20,
              backgroundColor: 'rgba(0,0,0,0.6)',
              padding: 10,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: '#fff', fontWeight: '700' }}>Close ✕</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </Modal>

    </SafeAreaView>
  );
}
