// app/components/Notifications.jsx
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useContext, useEffect, useState } from 'react';
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
import { setSelectedSearchUser } from '../../redux/selectedSearchUser';
import { ScreenContext } from './App';

// ✅ Added import
import { useTheme } from './useTheme';

export default function Notifications() {
  const { setScreen } = useContext(ScreenContext);
  const dispatch = useDispatch();
  const [notifications, setNotifications] = useState([]);
  const [unreadChats, setUnreadChats] = useState(0);

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API = Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  // ✅ Added theme hook
  const { theme } = useTheme();

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('sessionToken');
      if (!token) return;

      try {
        // 1) get current user
        const meRes = await fetch(`${API}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!meRes.ok) return;
        const me = await meRes.json();

        // 2) fetch mutual members
        const membersRes = await fetch(`${API}/mutual/members`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const membersJson = await membersRes.json();
        const rawList = Array.isArray(membersJson.list) ? membersJson.list : [];

        let totalUnread = 0;

        // 3) check each conversation for unread messages
        await Promise.all(
          rawList.map(async (u) => {
            const otherId = u.user_id;
            const cid = [me.user_id, otherId].sort().join('_');
            try {
              const msgRes = await fetch(
                `${API}/mutual/conversations/${cid}/messages`,
                { headers: { Authorization: `Bearer ${token}` } }
              );
              if (msgRes.ok) {
                const { messages } = await msgRes.json();
                const hist = Array.isArray(messages) ? messages : [];
                const unreadCount = hist.filter(
                  (m) => m.from !== me.user_id && m.status !== 'seen'
                ).length;
                totalUnread += unreadCount;
              }
            } catch {}
          })
        );

        setUnreadChats(totalUnread);

        // 4) fetch normal notifications
        const notifRes = await fetch(`${API}/users/${me.user_id}/notifications`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (notifRes.ok) {
          const notifJson = await notifRes.json();
          setNotifications(
            Array.isArray(notifJson.notifications) ? notifJson.notifications : []
          );
        }
      } catch (err) {
        console.error('Error loading notifications/unread:', err);
      }
    })();
  }, []);

  // handle request notification click
  const handleRequestClick = async (notif) => {
    try {
      const token = await AsyncStorage.getItem('sessionToken');
      if (!token) return;

      // notif.from contains the sender user_id
      const res = await fetch(`${API}/account/details?user_id=${notif.from}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const user = await res.json();
        dispatch(setSelectedSearchUser(user));
        setScreen('UserProfileView');
      }
    } catch (err) {
      console.error('Failed to open request notification', err);
    }
  };

  return (
    <>
      {/* ✅ Themed StatusBar and background */}
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />
      <SafeAreaView
        style={{ flex: 1, padding: 20, backgroundColor: theme.background }}
      >
        <TouchableOpacity onPress={() => setScreen('home')}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>

        <Text
          style={{
            fontSize: 28,
            fontWeight: 'bold',
            marginTop: 20,
            color: theme.text,
          }}
        >
          Notifications
        </Text>

        <ScrollView style={{ marginTop: 20 }}>
          {/* Special unread chats notification */}
          {unreadChats > 0 && (
            <TouchableOpacity
              style={{
                backgroundColor: theme.card || '#e6f0ff',
                padding: 12,
                borderRadius: 8,
                marginBottom: 12,
              }}
              onPress={() => setScreen('chatListFragment')}
            >
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: '500',
                  color: theme.accent || '#0057d9',
                }}
              >
                💬 You have {unreadChats} unread chat
                {unreadChats > 1 ? 's' : ''}.
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  color: theme.subText || '#555',
                }}
              >
                Tap to view your chats.
              </Text>
            </TouchableOpacity>
          )}

          {/* Normal notifications */}
          {notifications.length === 0 ? (
            <Text style={{ color: theme.subText }}></Text>
          ) : (
            notifications.map((notif, index) => {
              if (notif.label === 'request') {
                return (
                  <TouchableOpacity
                    key={index}
                    style={{
                      backgroundColor: theme.card || '#fff',
                      padding: 12,
                      borderRadius: 8,
                      marginBottom: 12,
                      borderWidth: 1,
                      borderColor: theme.border || '#ddd',
                    }}
                    onPress={() => handleRequestClick(notif)}
                  >
                    <Text style={{ fontSize: 15, color: theme.text }}>
                      🔔 {notif.text}
                    </Text>
                  </TouchableOpacity>
                );
              }
              return (
                <View
                  key={index}
                  style={{
                    backgroundColor: theme.card || '#fff',
                    padding: 12,
                    borderRadius: 8,
                    marginBottom: 12,
                    borderWidth: 1,
                    borderColor: theme.border || '#eee',
                  }}
                >
                  <Text style={{ fontSize: 15 }}>
                    🔔 {notif.text || notif}
                  </Text>
                </View>
              );
            })
          )}
        </ScrollView>
      </SafeAreaView>
    </>
  );
}
