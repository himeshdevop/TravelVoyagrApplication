// /app/components/AddSocialLinks.jsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useContext, useEffect, useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSelector } from 'react-redux';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
import { ScreenContext } from './App';
import styles from './styleSheets/AddSocialLinksStyles';
import { useTheme } from './useTheme';

export default function AddSocialLinks() {
  const { setScreen } = useContext(ScreenContext);
  const { theme } = useTheme();

  const [token, setToken] = useState(null);
  const [userId, setUserId] = useState(null);

  const [instagram, setInstagram] = useState('');
  const [snapchat, setSnapchat] = useState('');
  const [facebook, setFacebook] = useState('');
  const [whatsapp, setWhatsapp] = useState('');

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API =
    Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  // ---- 1) Load token ----
  useEffect(() => {
    AsyncStorage.getItem('sessionToken')
      .then((t) => t && setToken(t))
      .catch((err) =>
        console.warn('AddSocialLinks: AsyncStorage error', err)
      );
  }, []);

  // ---- 2) Fetch user + existing links ----
  useEffect(() => {
    if (!token) return;

    (async () => {
      try {
        const meRes = await fetch(`${API}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!meRes.ok) throw new Error(`me HTTP ${meRes.status}`);
        const me = await meRes.json();
        setUserId(me.user_id);

        const linksRes = await fetch(
          `${API}/account/socialLinks?user_id=${me.user_id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (!linksRes.ok)
          throw new Error(`socialLinks HTTP ${linksRes.status}`);

        const raw = await linksRes.text();
        let data;
        try {
          data = JSON.parse(raw);
        } catch {
          data = {};
        }

        const links =
          data.social_links
            ? typeof data.social_links === 'string'
              ? JSON.parse(data.social_links)
              : data.social_links
            : data;

        setInstagram(links.instagram || '');
        setSnapchat(links.snapchat || '');
        setFacebook(links.facebook || '');
        setWhatsapp(links.whatsapp || '');
      } catch (err) {
        console.warn('AddSocialLinks load error:', err?.message || err);
      }
    })();
  }, [token]);

  // ---- 3) Save handler ----
  const saveLinks = async () => {
    if (!token || !userId) return;

    try {
      const res = await fetch(`${API}/account/socialLinks`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          user_id: userId,
          social_links: { instagram, snapchat, facebook, whatsapp },
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error('AddSocialLinks: save failed:', errText);
        return;
      }

      setScreen('manageAccount');
    } catch (err) {
      console.error('AddSocialLinks: save error', err);
    }
  };

  // ---- 4) Render ----
  return (
    <>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.isDark ? '#000' : '#fff'}
      />
      <SafeAreaView
        style={[
          styles.container,
          { backgroundColor: theme.isDark ? '#000' : '#fff' },
        ]}
      >
        {/* Header / App Bar */}
        <View
          style={[
            styles.header,
            {
              backgroundColor: theme.isDark ? '#000' : '#fff',
              borderBottomColor: theme.isDark ? '#fff' : '#ddd',
              borderBottomWidth: 1,
            },
          ]}
        >
          <Pressable
            onPress={() => setScreen('manageAccount')}
            style={({ pressed }) => [
              styles.backButton,
              {
                borderColor: theme.isDark ? '#fff' : '#000',
                borderWidth: 1,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Text style={{ color: theme.isDark ? '#fff' : '#000' }}>Back</Text>
          </Pressable>
          <Text
            style={[
              styles.title,
              { color: theme.isDark ? '#fff' : '#000' },
            ]}
          >
            Social Links
          </Text>
        </View>

        <ScrollView
          contentContainerStyle={[
            styles.form,
            { backgroundColor: theme.isDark ? '#000' : '#fff' },
          ]}
        >
          <Text
            style={[
              styles.heading,
              { color: theme.isDark ? '#fff' : '#000' },
            ]}
          >
            Connect Your Social Profiles
          </Text>

          {/* Fields */}
          {[
            {
              label: 'Instagram',
              value: instagram,
              set: setInstagram,
              icon: require('../icons/instagramLogo.png'),
            },
            {
              label: 'Snapchat',
              value: snapchat,
              set: setSnapchat,
              icon: require('../icons/snapchatLogo.png'),
            },
            {
              label: 'Facebook',
              value: facebook,
              set: setFacebook,
              icon: require('../icons/facebookLogo.png'),
            },
            {
              label: 'WhatsApp',
              value: whatsapp,
              set: setWhatsapp,
              icon: require('../icons/whatsappLogo.png'),
            },
          ].map(({ label, value, set, icon }, i) => (
            <View
              key={i}
              style={[
                styles.fieldGroup,
                {
                  borderColor: theme.isDark ? '#fff' : '#ddd',
                  backgroundColor: theme.isDark ? '#000' : '#fff',
                },
              ]}
            >
              {/* Icon wrapped with white circle in dark mode */}
              <View
                style={{
                  backgroundColor: theme.isDark ? '#fff' : 'transparent',
                  borderRadius: 50,
                  padding: theme.isDark ? 4 : 0,
                }}
              >
                <Image source={icon} style={[styles.icon]} />
              </View>

              <TextInput
                style={[
                  styles.input,
                  {
                    color: theme.isDark ? '#fff' : '#000',
                    borderColor: theme.isDark ? '#fff' : '#ddd',
                  },
                ]}
                placeholder={`${label} URL`}
                placeholderTextColor={theme.isDark ? '#888' : '#666'}
                value={value}
                onChangeText={set}
                autoCapitalize="none"
              />
            </View>
          ))}

          {/* Save Button */}
          <Pressable
            onPress={saveLinks}
            style={({ pressed }) => [
              styles.saveButton,
              {
                backgroundColor: theme.isDark ? '#fff' : '#000',
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Text
              style={{
                color: theme.isDark ? '#000' : '#fff',
                fontWeight: '700',
              }}
            >
              Save Links
            </Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}
