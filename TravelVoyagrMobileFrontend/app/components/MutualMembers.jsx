// components/MutualMembers.jsx
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useContext, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
import { setPage } from '../../redux/mutualChatPrevPageSlice';
import { setCurrentChat } from '../../redux/selectedChatSlice';
import { setSelectedSearchUser } from '../../redux/selectedSearchUser';
import { ScreenContext } from './App';
import styles from './styleSheets/MutualMembersStyles';
import { useTheme } from './useTheme';

export default function MutualMembers() {
  const { setScreen } = useContext(ScreenContext);
  const dispatch = useDispatch();
  const { theme } = useTheme();

  const [me, setMe] = useState(null);
  const [selfImageBroken, setSelfImageBroken] = useState(false);
  const [showRequests, setShowRequests] = useState(false);
  const [list, setList] = useState([]);
  const [count, setCount] = useState(0);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [brokenImages, setBrokenImages] = useState(new Set());

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API =
    Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  // 1️⃣ Load current user
  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('sessionToken');
      if (!token) return;
      try {
        const res = await fetch(`${API}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) setMe(await res.json());
      } catch (err) {
        console.error('Failed to load /auth/me:', err);
      }
    })();
  }, []);

  // 2️⃣ Load mutual members / requests
  useEffect(() => {
    const loadList = async () => {
      setLoading(true);
      try {
        const token = await AsyncStorage.getItem('sessionToken');
        if (!token || !me?.user_id) {
          setList([]);
          setCount(0);
          setLoading(false);
          return;
        }

        const path = showRequests ? '/mutual/requests' : '/mutual/members';
        const res = await fetch(API + path, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        const rawList = Array.isArray(data.list) ? data.list : [];

        const detailed = await Promise.all(
          rawList.map(async (u) => {
            let details = {};
            try {
              const detRes = await fetch(
                `${API}/account/details?user_id=${u.user_id}`,
                { headers: { Authorization: `Bearer ${token}` } }
              );
              if (detRes.ok) details = await detRes.json();
            } catch {}

            // Check privacy
            let hidePicture = false;
            try {
              const privRes = await fetch(`${API}/mutual/hideProfilePicture`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ user_id: u.user_id }),
              });
              if (privRes.ok) {
                const ret = await privRes.json();
                if (ret === 1) hidePicture = true;
                else if (Array.isArray(ret) && !ret.includes(me.user_id))
                  hidePicture = true;
              }
            } catch {}

            return {
              ...u,
              username: details.username,
              first_name: details.first_name,
              last_name: details.last_name,
              profile_picture: details.profile_picture,
              hidePicture,
            };
          })
        );

        const filtered = detailed.filter((u) =>
          (u.username || '').toLowerCase().includes(search.toLowerCase())
        );

        setList(filtered);
        setCount(
          typeof data.count === 'number' ? data.count : filtered.length
        );
      } catch (err) {
        console.error('Failed to load list:', err);
        Alert.alert('Error', err.message);
        setList([]);
        setCount(0);
      } finally {
        setLoading(false);
      }
    };

    loadList();
  }, [showRequests, search, me]);

  // 3️⃣ Accept request
  const acceptRequest = async (requesterId) => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('sessionToken');
      const res = await fetch(`${API}/mutual/requests/${requesterId}/accept`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || 'Accept failed');
      setList((prev) => prev.filter((u) => u.user_id !== requesterId));
      setCount((prev) => prev - 1);
      Alert.alert('Success', 'Request accepted');
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  // 4️⃣ Start chat
  const startChat = async (user) => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('sessionToken');
      const res = await fetch(`${API}/mutual/conversations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ otherId: user.user_id }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || 'Could not start chat');
      dispatch(setCurrentChat(body.conversationId));
      dispatch(setSelectedSearchUser(user));
      dispatch(setPage('mutualMembers'));
      setScreen('chatWindow');
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  // 5️⃣ Unfollow
  const unfollow = async (userId) => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('sessionToken');
      const res = await fetch(`${API}/mutual/members/${userId}/unfollow`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || 'Unfollow failed');
      setList((prev) => prev.filter((u) => u.user_id !== userId));
      setCount((prev) => prev - 1);
      setOpenMenuId(null);
      Alert.alert('Unfollowed', 'User removed and chat deleted');
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const renderSelfAvatar = () => {
    if (!me?.profile_picture || selfImageBroken) {
      return (
        <Ionicons
          name="person-circle"
          size={36}
          color={theme.isDark ? '#fff' : '#555'}
        />
      );
    }
    return (
      <Image
        source={{ uri: `${API}/account/profileImage/${me.profile_picture}` }}
        style={styles.headerAvatar}
        onError={() => setSelfImageBroken(true)}
      />
    );
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.isDark ? '#000' : '#f5f5f5',
          borderColor: theme.isDark ? '#fff' : '#e6e6e6',
        },
      ]}
    >
      {/* Header */}
      <View
        style={[
          styles.headerTop,
          {
            backgroundColor: theme.isDark ? '#000' : '#fff',
            borderColor: theme.isDark ? '#fff' : '#e6e6e6',
          },
        ]}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setScreen('home')}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color={theme.isDark ? '#fff' : '#000'}
          />
        </TouchableOpacity>

        <View style={styles.headerMeBlock}>
          {renderSelfAvatar()}
          {!!me && (
            <Text
              style={[
                styles.headerUsername,
                { color: theme.isDark ? '#fff' : '#111' },
              ]}
            >
              {me.username}
            </Text>
          )}
        </View>
      </View>

      {/* Toggle row */}
      <View
        style={[
          styles.headerRow,
          {
            backgroundColor: theme.isDark ? '#000' : '#fff',
            borderColor: theme.isDark ? '#fff' : '#e6e6e6',
          },
        ]}
      >
        <Text
          style={[
            styles.countText,
            { color: theme.isDark ? '#fff' : '#333' },
          ]}
        >
          {showRequests ? 'Requests' : 'Mutual Members'}: {count}
        </Text>
        <TouchableOpacity
          style={[
            styles.toggleBtn,
            {
              backgroundColor: theme.isDark ? '#222' : '#f0f6ff',
              borderColor: theme.isDark ? '#fff' : 'transparent',
              borderWidth: theme.isDark ? 1 : 0,
            },
          ]}
          onPress={() => setShowRequests((v) => !v)}
        >
          <Text
            style={[
              styles.toggleTxt,
              { color: theme.isDark ? '#fff' : '#007AFF' },
            ]}
          >
            {showRequests ? 'Members' : 'Requests'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View
        style={[
          styles.searchRow,
          {
            backgroundColor: theme.isDark ? '#000' : '#fff',
            borderColor: theme.isDark ? '#fff' : '#e6e6e6',
          },
        ]}
      >
        <TextInput
          style={[
            styles.searchInput,
            {
              backgroundColor: theme.isDark ? '#111' : '#f0f0f0',
              color: theme.isDark ? '#fff' : '#333',
              borderColor: theme.isDark ? '#fff' : 'transparent',
              borderWidth: theme.isDark ? 1 : 0,
            },
          ]}
          placeholder={
            showRequests ? 'Search requests…' : 'Search members…'
          }
          placeholderTextColor={theme.isDark ? '#aaa' : '#666'}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* List */}
      {loading ? (
        <ActivityIndicator
          style={{ marginTop: 20 }}
          color={theme.isDark ? '#fff' : '#007AFF'}
        />
      ) : (
        <ScrollView
          style={[
            styles.list,
            { backgroundColor: theme.isDark ? '#000' : '#fff' },
          ]}
        >
          {list.map((u) => (
            <View
              key={u.user_id}
              style={[
                styles.item,
                {
                  backgroundColor: theme.isDark ? '#000' : '#fff',
                  borderColor: theme.isDark ? '#fff' : '#f0f0f0',
                },
              ]}
            >
              {u.hidePicture || !u.profile_picture ? (
                <Ionicons
                  name="person-circle"
                  size={32}
                  color={theme.isDark ? '#fff' : '#555'}
                />
              ) : (
                <Image
                  source={{
                    uri: `${API}/account/profileImage/${u.profile_picture}`,
                  }}
                  style={styles.avatar}
                  onError={() =>
                    setBrokenImages((prev) =>
                      new Set(prev).add(u.user_id)
                    )
                  }
                />
              )}

              <View style={styles.userInfo}>
                <Text
                  style={[
                    styles.itemTxt,
                    { color: theme.isDark ? '#fff' : '#111' },
                  ]}
                >
                  {u.username}
                </Text>
                <Text
                  style={[
                    styles.itemSubTxt,
                    { color: theme.isDark ? '#ddd' : '#777' },
                  ]}
                >
                  {u.first_name} {u.last_name}
                </Text>
              </View>

              {showRequests ? (
                <TouchableOpacity
                  style={[
                    styles.acceptBtn,
                    {
                      backgroundColor: theme.isDark ? '#fff' : '#007AFF',
                    },
                  ]}
                  onPress={() => acceptRequest(u.user_id)}
                >
                  <Text
                    style={[
                      styles.acceptTxt,
                      { color: theme.isDark ? '#000' : '#fff' },
                    ]}
                  >
                    Accept
                  </Text>
                </TouchableOpacity>
              ) : (
                <>
                  <TouchableOpacity
                    style={[
                      styles.messageBtn,
                      {
                        backgroundColor: theme.isDark ? '#fff' : '#28A745',
                      },
                    ]}
                    onPress={() => startChat(u)}
                  >
                    <Text
                      style={[
                        styles.messageTxt,
                        { color: theme.isDark ? '#000' : '#fff' },
                      ]}
                    >
                      Message
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.menuBtn}
                    onPress={() =>
                      setOpenMenuId(
                        openMenuId === u.user_id ? null : u.user_id
                      )
                    }
                  >
                    <Ionicons
                      name="ellipsis-vertical"
                      size={20}
                      color={theme.isDark ? '#fff' : '#999'}
                    />
                  </TouchableOpacity>

                  {openMenuId === u.user_id && (
                    <View
                      style={[
                        styles.dropdown,
                        {
                          backgroundColor: theme.isDark ? '#000' : '#fff',
                          borderColor: theme.isDark ? '#fff' : '#ccc',
                        },
                      ]}
                    >
                      <TouchableOpacity
                        style={styles.dropdownItem}
                        onPress={() => unfollow(u.user_id)}
                      >
                        <Text
                          style={[
                            styles.dropdownText,
                            { color: theme.isDark ? '#fff' : '#333' },
                          ]}
                        >
                          Unfollow
                        </Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </>
              )}
            </View>
          ))}

          {list.length === 0 && (
            <View style={styles.noResults}>
              <Text
                style={[
                  styles.noResultsText,
                  { color: theme.isDark ? '#fff' : '#777' },
                ]}
              >
                {showRequests
                  ? 'No pending requests.'
                  : 'No mutual members.'}
              </Text>
            </View>
          )}
        </ScrollView>
      )}
    </View>
  );
}
