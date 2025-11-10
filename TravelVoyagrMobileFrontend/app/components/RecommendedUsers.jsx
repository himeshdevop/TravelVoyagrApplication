import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useContext, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
import { setSelectedSearchUser } from '../../redux/selectedSearchUser';
import { ScreenContext } from './App';
import styles from './styleSheets/RecommendedUsersStyles';
import { useTheme } from './useTheme';

export default function RecommendedUsers() {
  const { setScreen } = useContext(ScreenContext);
  const dispatch = useDispatch();
  const { theme } = useTheme();

  const [recommended, setRecommended] = useState([]);
  const [brokenImages, setBrokenImages] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [myId, setMyId] = useState(null);

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API_BASE_URL =
    Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  useEffect(() => {
    (async () => {
      try {
        const token = await AsyncStorage.getItem('sessionToken');
        if (!token) throw new Error('Not logged in');

        // Fetch current user
        const meRes = await fetch(`${API_BASE_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!meRes.ok) throw new Error('Could not fetch current user');
        const me = await meRes.json();
        setMyId(me.user_id);

        // Fetch blockers
        const blockersRes = await fetch(`${API_BASE_URL}/mutual/blockers/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const blockersData = await blockersRes.json();
        const myBlockers = Array.isArray(blockersData.blockers)
          ? blockersData.blockers.map(String)
          : [];

        // Fetch who I blocked
        const iBlockedRes = await fetch(`${API_BASE_URL}/mutual/blocked/by-me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const iBlockedData = await iBlockedRes.json();
        const iBlocked = Array.isArray(iBlockedData.blocked)
          ? iBlockedData.blocked.map(String)
          : [];

        // Fetch recommendations
        const recRes = await fetch(
          `${API_BASE_URL}/ml/recommend/${me.user_id}?topK=10`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (!recRes.ok) throw new Error('Could not fetch recommendations');
        const recs = await recRes.json();

        const filtered = recs.filter(
          (r) =>
            r.otherUserId !== me.user_id &&
            !myBlockers.includes(String(r.otherUserId)) &&
            !iBlocked.includes(String(r.otherUserId))
        );

        // Enrich users
        const enriched = await Promise.all(
          filtered.map(async (r) => {
            const detRes = await fetch(
              `${API_BASE_URL}/account/details?user_id=${r.otherUserId}`,
              { headers: { Authorization: `Bearer ${token}` } }
            );
            const user = await detRes.json();

            const imageUrl = user.profile_picture
              ? `${API_BASE_URL}/account/profileImage/${user.profile_picture}`
              : null;

            return {
              user_id: user.user_id,
              username: user.username,
              first_name: user.first_name,
              last_name: user.last_name,
              profilePicture: imageUrl,
              modelScore: r.modelScore,
              matchScore: r.matchScore,
              commonScore: r.commonScore,
              commonCharacteristics: r.commonCharacteristics,
              finalScore: r.finalScore,
            };
          })
        );

        // Check hideProfilePicture
        const withHide = await Promise.all(
          enriched.map(async (user) => {
            try {
              const hidRes = await fetch(
                `${API_BASE_URL}/mutual/hideProfilePicture`,
                {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                  },
                  body: JSON.stringify({ user_id: user.user_id }),
                }
              );
              const result = await hidRes.json();

              let hide = false;
              if (result === 1) hide = true;
              else if (Array.isArray(result)) {
                if (!result.includes(me.user_id)) hide = true;
              }
              return { ...user, hidePicture: hide };
            } catch (e) {
              console.warn('Error hideProfilePicture for', user.user_id, e);
              return { ...user, hidePicture: false };
            }
          })
        );

        setRecommended(withHide);
      } catch (err) {
        console.error('Error loading recommendations:', err);
        Alert.alert('Error', err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handlePress = (user) => {
    dispatch(setSelectedSearchUser(user));
    setScreen('UserProfileView');
  };

  if (loading) {
    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.isDark ? '#000' : '#fff',
          },
        ]}
      >
        <ActivityIndicator size="small" color={theme.isDark ? '#fff' : '#000'} />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.isDark ? '#000' : '#fff',
        },
      ]}
    >
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {recommended.map((user) => (
          <TouchableOpacity
            key={user.user_id}
            style={[
              styles.userContainer,
              {
                backgroundColor: theme.isDark ? '#000' : '#f9f9f9',
              },
            ]}
            onPress={() => handlePress(user)}
          >
            <Image
              source={
                user.profilePicture &&
                !brokenImages.has(user.user_id) &&
                !user.hidePicture
                  ? { uri: user.profilePicture }
                  : require('../icons/userAvatar.png')
              }
              style={styles.profileImage}
              onError={() =>
                setBrokenImages((prev) => new Set(prev).add(user.user_id))
              }
            />
            <Text
              style={[
                styles.userName,
                { color: theme.isDark ? '#fff' : '#000' },
              ]}
            >
              {user.username}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
