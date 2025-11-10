// /app/components/ManagePrivacy.jsx
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import React, { useContext, useEffect, useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Switch,
  Text,
  View,
} from 'react-native';
import { useSelector } from 'react-redux';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
import { ScreenContext } from './App';
import styles from './styleSheets/ManagePrivacyStyles';
import { useTheme } from './useTheme';

export default function ManagePrivacy() {
  const { setScreen } = useContext(ScreenContext);
  const { isDarkTheme } = useTheme();
  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API =
    Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  const [token, setToken] = useState(null);
  const [userId, setUserId] = useState(null);
  const [hideProfile, setHideProfile] = useState(false);
  const [profileScope, setProfileScope] = useState('everyone');
  const [hideEmail, setHideEmail] = useState(false);
  const [emailScope, setEmailScope] = useState('everyone');
  const [hidePrefs, setHidePrefs] = useState(false);
  const [prefsScope, setPrefsScope] = useState('everyone');

  const whiteCircle = {
    backgroundColor: '#fff',
    borderRadius: 50,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
  };

  // Load token
  useEffect(() => {
    AsyncStorage.getItem('sessionToken').then((t) => t && setToken(t));
  }, []);

  // Get userId
  useEffect(() => {
    if (!token) return;
    (async () => {
      const me = await fetch(`${API}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then((r) => r.json());
      setUserId(me.user_id);
    })();
  }, [token]);

  // Fetch privacy settings
  useEffect(() => {
    if (!token || !userId) return;
    (async () => {
      const p = await fetch(`${API}/account/privacy?user_id=${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then((r) => r.json());
      setHideProfile(Boolean(p.hide_profile_picture));
      setProfileScope(p.profile_picture_scope);
      setHideEmail(Boolean(p.hide_email));
      setEmailScope(p.email_scope);
      setHidePrefs(Boolean(p.hide_preferences));
      setPrefsScope(p.preferences_scope);
    })();
  }, [token, userId]);

  // Save handler
  const handleSave = async () => {
    if (!token || !userId) return;
    await fetch(`${API}/account/privacy`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        user_id: userId,
        hide_profile_picture: hideProfile,
        profile_picture_scope: profileScope,
        hide_email: hideEmail,
        email_scope: emailScope,
        hide_preferences: hidePrefs,
        preferences_scope: prefsScope,
      }),
    });
    setScreen('manageAccount');
  };

  const ScopePicker = ({ value, onChange }) => {
    const items = [
      { label: 'Everyone', value: 'everyone' },
      { label: 'Strangers', value: 'strangers' },
    ];

    if (Platform.OS === 'ios') {
      return (
        <IOSPickerCell
          value={value}
          onChange={onChange}
          items={items}
          placeholder="Who can see it?"
        />
      );
    }

    // Android/Web: keep inline dropdown
    return (
      <View style={[styles.pickerWrapper, { borderWidth: 1, borderColor: '#000', backgroundColor: '#fff', borderRadius: 8 }]}>
        <Picker
          selectedValue={value}
          onValueChange={onChange}
          dropdownIconColor="#000"
          style={{ height: 44 }}
        >
          {items.map(it => (
            <Picker.Item key={it.value} label={it.label} value={it.value} color="#000" />
          ))}
        </Picker>
      </View>
    );
  };

  // Row for switches
  const Row = ({ label, switchValue, onSwitch }) => (
    <View
      style={[
        styles.row,
        {
          borderBottomWidth: 1,
          borderBottomColor: isDarkTheme ? '#333' : '#ccc',
        },
      ]}
    >
      <Text
        style={[styles.label, { color: isDarkTheme ? '#fff' : '#000' }]}
      >
        {label}
      </Text>
      <Switch
        trackColor={{
          false: '#767577',
          true: isDarkTheme ? '#fff' : '#000',
        }}
        thumbColor={switchValue ? (isDarkTheme ? '#000' : '#fff') : '#f4f3f4'}
        ios_backgroundColor="#3e3e3e"
        onValueChange={onSwitch}
        value={switchValue}
      />
    </View>
  );

  const IOSPickerCell = ({ value, onChange, items, placeholder = 'Select…' }) => {
    const [open, setOpen] = useState(false);
    const [temp, setTemp] = useState(value);

    const label = items.find(it => it.value === value)?.label ?? '';

    return (
      <>
        <Pressable
          onPress={() => { setTemp(value); setOpen(true); }}
          style={({ pressed }) => [
            { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingVertical: 12, paddingHorizontal: 12, backgroundColor: '#fff' },
            pressed && { opacity: 0.8 },
          ]}
        >
          <Text style={{ fontSize: 16, color: '#111' }}>
            {label || placeholder}
          </Text>
        </Pressable>

        <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
          <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.25)' }}>
            <View style={{ backgroundColor: '#fff', borderTopLeftRadius: 16, borderTopRightRadius: 16, paddingTop: 10, paddingBottom: 12, overflow: 'visible' }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 12, marginBottom: 6 }}>
                <Pressable onPress={() => setOpen(false)}><Text style={{ color: '#EF4444', fontWeight: '600' }}>Cancel</Text></Pressable>
                <Pressable onPress={() => { onChange(temp); setOpen(false); }}><Text style={{ color: '#111', fontWeight: '800' }}>Done</Text></Pressable>
              </View>

              <View style={{ height: 216, justifyContent: 'center' }}>
                <Picker
                  selectedValue={temp}
                  onValueChange={setTemp}
                  style={{ width: '100%', backgroundColor: '#fff' }}
                  itemStyle={{ fontSize: 20 }}
                >
                  {items.map(it => (
                    <Picker.Item key={String(it.value)} label={String(it.label)} value={it.value} color="#111" />
                  ))}
                </Picker>
              </View>
            </View>
          </View>
        </Modal>
      </>
    );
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
        backgroundColor={isDarkTheme ? '#000' : '#fff'} // ← Removed blue completely
      />

      {/* Header */}
      <View
        style={[
          styles.appBar,
          {
            borderBottomColor: isDarkTheme ? '#fff' : '#000',
            borderBottomWidth: 1,
            backgroundColor: isDarkTheme ? '#000' : '#fff', // Neutral header background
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
            styles.appTitle,
            { color: isDarkTheme ? '#fff' : '#000', marginLeft: 10 },
          ]}
        >
          Privacy
        </Text>
      </View>

      {/* Body */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[styles.content, { paddingBottom: 24, backgroundColor: isDarkTheme ? '#000' : '#fff' }]}
        contentInsetAdjustmentBehavior="always"
        keyboardShouldPersistTaps="handled"
      >
        {/* Card 1 */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: isDarkTheme ? '#111' : '#fff',
              borderColor: isDarkTheme ? '#fff' : '#000',
              borderWidth: 1,
            },
          ]}
        >
          <Text
            style={[styles.cardTitle, { color: isDarkTheme ? '#fff' : '#000' }]}
          >
            Profile Picture
          </Text>
          <Row
            label="Hide Profile Picture"
            switchValue={hideProfile}
            onSwitch={setHideProfile}
          />
          <Text
            style={[styles.subLabel, { color: isDarkTheme ? '#ccc' : '#555' }]}
          >
            Who can see it?
          </Text>
          <ScopePicker value={profileScope} onChange={setProfileScope} />
        </View>

        {/* Card 2 */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: isDarkTheme ? '#111' : '#fff',
              borderColor: isDarkTheme ? '#fff' : '#000',
              borderWidth: 1,
            },
          ]}
        >
          <Text
            style={[styles.cardTitle, { color: isDarkTheme ? '#fff' : '#000' }]}
          >
            Name and Email
          </Text>
          <Row
            label="Hide Name and Email"
            switchValue={hideEmail}
            onSwitch={setHideEmail}
          />
          <Text
            style={[styles.subLabel, { color: isDarkTheme ? '#ccc' : '#555' }]}
          >
            Who can see it?
          </Text>
          <ScopePicker value={emailScope} onChange={setEmailScope} />
        </View>

        {/* Card 3 */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: isDarkTheme ? '#111' : '#fff',
              borderColor: isDarkTheme ? '#fff' : '#000',
              borderWidth: 1,
            },
          ]}
        >
          <Text
            style={[styles.cardTitle, { color: isDarkTheme ? '#fff' : '#000' }]}
          >
            Preferences
          </Text>
          <Row
            label="Hide Preferences"
            switchValue={hidePrefs}
            onSwitch={setHidePrefs}
          />
          <Text
            style={[styles.subLabel, { color: isDarkTheme ? '#ccc' : '#555' }]}
          >
            Who can see it?
          </Text>
          <ScopePicker value={prefsScope} onChange={setPrefsScope} />
        </View>

        {/* Save Button */}
        <Pressable
          style={({ pressed }) => [
            styles.primaryBtn,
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
            Save Changes
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
