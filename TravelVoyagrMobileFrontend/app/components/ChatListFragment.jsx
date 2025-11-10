import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useContext, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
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
import styles from './styleSheets/ChatListFragmentStyles';
import { useTheme } from './useTheme';

export default function ChatListFragment() {
  const { setScreen } = useContext(ScreenContext);
  const dispatch = useDispatch();
  const { theme } = useTheme();

  const [me, setMe] = useState(null);
  const [search, setSearch] = useState('');
  const [convos, setConvos] = useState([]);
  const [loading, setLoading] = useState(false);

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API = Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  // Load current user
  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('sessionToken');
      if (!token) return;
      try {
        const res = await fetch(`${API}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const user = await res.json();
          setMe(user);
        }
      } catch (e) {
        console.error('auth/me failed', e);
      }
    })();
  }, []);

  // Fetch mutual members and filter to those with ≥1 message
  useEffect(() => {
    if (!me?.user_id) return;
    setLoading(true);
    (async () => {
      const token = await AsyncStorage.getItem('sessionToken');
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const membersRes = await fetch(`${API}/mutual/members`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const membersJson = await membersRes.json();
        const rawList = Array.isArray(membersJson.list)
          ? membersJson.list
          : [];

        const enriched = await Promise.all(
          rawList.map(async (u) => {
            const otherId = u.user_id;
            const cid = [me.user_id, otherId].sort().join('_');

            let hist = [];
            try {
              const msgRes = await fetch(
                `${API}/mutual/conversations/${cid}/messages`,
                { headers: { Authorization: `Bearer ${token}` } }
              );
              if (msgRes.ok) {
                const { messages } = await msgRes.json();
                hist = Array.isArray(messages) ? messages : [];
              }
            } catch {}

            if (hist.length === 0) return null;

            const unreadCount = hist.filter(
              (m) => m.from !== me.user_id && m.status !== 'seen'
            ).length;
            const lastTs = hist
              .map((m) => new Date(m.ts))
              .reduce((max, d) => (d > max ? d : max), new Date(0))
              .toISOString();

            let details = {};
            try {
              const detRes = await fetch(
                `${API}/account/details?user_id=${otherId}`,
                { headers: { Authorization: `Bearer ${token}` } }
              );
              if (detRes.ok) details = await detRes.json();
            } catch {}

            return {
              conversationId: cid,
              user_id: otherId,
              username: details.username || 'Unknown',
              profile_picture: details.profile_picture,
              unread_count: unreadCount,
              last_message_ts: lastTs,
            };
          })
        );

        const filtered = enriched
          .filter((item) => item !== null)
          .sort(
            (a, b) =>
              new Date(b.last_message_ts) - new Date(a.last_message_ts)
          );

        setConvos(filtered);
      } catch (e) {
        console.error('Error loading chats:', e);
        setConvos([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [me]);

  // open chat
  const openChat = (user) => {
    dispatch(setPage('chatListFragment'));
    dispatch(setCurrentChat(user.conversationId));
    dispatch(setSelectedSearchUser(user));
    setScreen('chatWindow');
  };

  // apply search
  const visible = convos.filter((c) =>
    c.username.toLowerCase().includes(search.toLowerCase())
  );

  const iconWrapperStyle = theme.isDark
    ? { backgroundColor: '#fff', borderRadius: 50, padding: 5 }
    : {};

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: theme.isDark ? '#000' : '#fff' },
      ]}
    >
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.isDark ? '#000' : '#fff'}
      />

      {/* Header */}
      <View
        style={[
          styles.headerTop,
          {
            backgroundColor: theme.isDark ? '#000' : '#fff',
            borderBottomColor: theme.isDark ? '#fff' : '#ccc',
            borderBottomWidth: 1,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setScreen('home')}
        >
          <View style={iconWrapperStyle}>
            <Ionicons name="arrow-back" size={24} color="#000" />
          </View>
        </TouchableOpacity>
        <Text
          style={[
            styles.headerTitle,
            { color: theme.isDark ? '#fff' : '#000' },
          ]}
        >
          Chats
        </Text>
      </View>

      {/* ✅ Fixed Search Bar */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 10,
          marginHorizontal: 10,
          marginVertical: 8,
          borderRadius: 10,
          backgroundColor: theme.isDark ? '#000' : '#f5f5f5',
          borderWidth: 1,
          borderColor: theme.isDark ? '#fff' : '#ccc',
        }}
      >
        <View style={[iconWrapperStyle, { marginRight: 8 }]}>
          <Ionicons name="search" size={20} color="#000" />
        </View>
        <TextInput
          style={{
            flex: 1,
            color: theme.isDark ? '#fff' : '#000',
            paddingVertical: 6,
            fontSize: 16,
          }}
          placeholder="Search chats…"
          placeholderTextColor={theme.isDark ? '#888' : '#666'}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* List */}
      {loading ? (
        <ActivityIndicator
          style={{ marginTop: 20 }}
          color={theme.isDark ? '#fff' : '#000'}
        />
      ) : (
        <ScrollView style={styles.list}>
          {visible.map((u) => {
            const count = u.unread_count;
            const unreadText = `${count} unread message${count === 1 ? '' : 's'}`;
            return (
              <TouchableOpacity
                key={u.conversationId}
                style={[
                  styles.item,
                  {
                    backgroundColor: theme.isDark ? '#000' : '#fff',
                    borderBottomColor: theme.isDark ? '#fff' : '#eee',
                    borderBottomWidth: 1,
                  },
                ]}
                onPress={() => openChat(u)}
              >
                {u.profile_picture ? (
                  <Image
                    source={{
                      uri: `${API}/account/profileImage/${u.profile_picture}`,
                    }}
                    style={styles.avatar}
                  />
                ) : (
                  <View style={iconWrapperStyle}>
                    <Ionicons name="person-circle" size={40} color="#000" />
                  </View>
                )}
                <View style={styles.userInfo}>
                  <Text
                    style={[
                      styles.username,
                      { color: theme.isDark ? '#fff' : '#000' },
                    ]}
                  >
                    {u.username}
                  </Text>
                  <Text
                    style={[
                      styles.unreadCount,
                      { color: theme.isDark ? '#ccc' : '#555' },
                    ]}
                  >
                    {unreadText}
                  </Text>
                </View>
                {count > 0 && (
                  <View
                    style={[
                      styles.blueDot,
                      { backgroundColor: theme.isDark ? '#fff' : '#007AFF' },
                    ]}
                  />
                )}
              </TouchableOpacity>
            );
          })}

          {!loading && visible.length === 0 && (
            <View style={styles.noResults}>
              <Text
                style={[
                  styles.noResultsText,
                  { color: theme.isDark ? '#ccc' : '#777' },
                ]}
              >
                No chats found.
              </Text>
            </View>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
