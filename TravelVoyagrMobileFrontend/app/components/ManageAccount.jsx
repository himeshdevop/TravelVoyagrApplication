// app/components/ManageAccount.jsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { useContext, useEffect, useRef, useState } from 'react';
import {
  Alert,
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
import styles from './styleSheets/ManageAccountStyles';
import { useTheme } from './useTheme';

export default function ManageAccount() {
  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API_BASE_URL =
    Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;
  const { setScreen } = useContext(ScreenContext);
  const webInputRef = useRef(null);
  const { theme } = useTheme();

  const [token, setToken] = useState(null);
  const [userId, setUserId] = useState(null);
  const [userName, setUsername] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [contact, setContact] = useState('');
  const [photoSource, setPhotoSource] = useState(
    require('../icons/userAvatar.png')
  );
  const [photoFile, setPhotoFile] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('sessionToken')
      .then((t) => t && setToken(t))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!token) return;
    (async () => {
      const meRes = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const me = await meRes.json();
      if (!meRes.ok)
        return Alert.alert('Error', me.error || 'Could not fetch user');

      setUserId(me.user_id);
      setUsername(me.username);
      setFirstName(me.first_name);
      setLastName(me.last_name);
      setAddress(me.address);
      setContact(me.contact_number);

      const picSrc = me.profile_picture
        ? { uri: `${API_BASE_URL}/account/profileImage/${me.profile_picture}` }
        : require('../icons/userAvatar.png');
      setPhotoSource(picSrc);
      setPhotoFile(null);
    })().catch(() => {});
  }, [token]);

  const onWebFileChange = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 25 * 1024 * 1024)
      return Alert.alert('Too large', 'Max 25 MB.');
    const uri = URL.createObjectURL(f);
    setPhotoFile({ uri, name: f.name, mimeType: f.type, webFile: f });
    setPhotoSource({ uri });
  };

  const pickImage = async () => {
    if (Platform.OS === 'web') {
      webInputRef.current?.click();
      return;
    }
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted')
      return Alert.alert('Permission denied', 'Photo permissions are required.');
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (res.canceled) return;
    const a = res.assets?.[0];
    if (!a?.uri) return;
    const name = a.fileName ?? a.uri.split('/').pop();
    const ext = (name?.split('.').pop() || 'jpg').toLowerCase();
    const mimeType = `image/${ext === 'jpg' ? 'jpeg' : ext}`;
    setPhotoFile({ uri: a.uri, name, mimeType, webFile: null });
    setPhotoSource({ uri: a.uri });
  };

  const deleteProfilePhoto = async () => {
    if (!token || !userId) return;
    try {
      const res = await fetch(`${API_BASE_URL}/account/profileImage`, {
        method: 'DELETE',
        headers: {
          'content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ user_id: userId }),
      });
      if (!res.ok) {
        const msg = await res.json().catch(() => ({}));
        return Alert.alert('Error', msg.error || 'Could not remove profile photo.');
      }
      setPhotoFile(null);
      setPhotoSource(require('../icons/userAvatar.png'));
    } catch (e) {
      Alert.alert('Error', e.message);
    }
  };

  const saveProfile = async () => {
    if (!token || !userId)
      return Alert.alert('Missing session', 'Please log in first.');
    const form = new FormData();
    form.append('user_id', userId);
    form.append('username', userName);
    form.append('first_name', firstName);
    form.append('last_name', lastName);
    form.append('address', address);
    form.append('contact_number', contact);
    if (photoFile) {
      if (photoFile.webFile) form.append('profile_picture', photoFile.webFile);
      else
        form.append('profile_picture', {
          uri: photoFile.uri,
          name: photoFile.name,
          type: photoFile.mimeType,
        });
    }

    try {
      const res = await fetch(`${API_BASE_URL}/account/updateProfileInfo`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: form,
      });
      const json = await res.json();
      if (!res.ok)
        return Alert.alert('Save failed', json.error || 'Please try again.');
      setScreen('home');
    } catch (e) {
      Alert.alert('Save error', e.message);
    }
  };

  const actuallyDeleteAccount = async () => {
    if (!token || !userId) return;
    try {
      setDeleting(true);
      const res = await fetch(`${API_BASE_URL}/account`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ user_id: userId }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        console.log('Delete failed:', json.error || 'Please try again.');
        setDeleting(false);
        return;
      }
      await AsyncStorage.removeItem('sessionToken');
      setConfirmOpen(false);
      setDeleting(false);
      setScreen('start');
    } catch (e) {
      console.log('Delete failed:', e.message);
      setDeleting(false);
    }
  };

  return (
    <>
      {Platform.OS === 'web' && (
        <input
          ref={webInputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={onWebFileChange}
        />
      )}

      <SafeAreaView
        style={[
          styles.container,
          { backgroundColor: theme.isDark ? '#000' : '#fff' },
        ]}
      >
        <StatusBar
          barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        />

        {/* Header */}
        <View
          style={[
            styles.appBar,
            {
              borderBottomWidth: 1,
              borderBottomColor: theme.isDark ? '#fff' : '#ddd',
              backgroundColor: theme.isDark ? '#000' : '#fff',
            },
          ]}
        >
          <Pressable
            style={({ pressed }) => [
              styles.backPill,
              pressed && styles.backPillPressed,
              {
                borderColor: theme.isDark ? '#fff' : '#000',
                borderWidth: 1,
              },
            ]}
            onPress={() => setScreen('home')}
          >
            <Text
              style={[
                styles.backText,
                { color: theme.isDark ? '#fff' : '#000' },
              ]}
            >
              Back
            </Text>
          </Pressable>
          <Text
            style={[
              styles.appTitle,
              { color: theme.isDark ? '#fff' : '#000' },
            ]}
          >
            Manage Account
          </Text>
        </View>

        <ScrollView
          contentContainerStyle={[
            styles.content,
            { backgroundColor: theme.isDark ? '#000' : '#fff' },
          ]}
        >
          {/* Avatar Card */}
          <View
            style={[
              styles.card,
              {
                backgroundColor: theme.isDark ? '#000' : '#fff',
                borderColor: theme.isDark ? '#fff' : '#ddd',
                borderWidth: 1,
              },
            ]}
          >
            <Text
              style={[
                styles.cardTitle,
                { color: theme.isDark ? '#fff' : '#000' },
              ]}
            >
              Profile Photo
            </Text>
            <Pressable
              style={({ pressed }) => [
                styles.avatarWrap,
                pressed && styles.avatarWrapPressed,
                { borderColor: theme.isDark ? '#fff' : '#ddd', borderWidth: 1 },
              ]}
              onPress={pickImage}
            >
              <Image
                source={photoSource}
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: 60,
                  borderWidth: 2,
                  borderColor: theme.isDark ? '#fff' : '#000',
                }}
              />
            </Pressable>
            <Pressable
              onPress={deleteProfilePhoto}
              style={({ pressed }) => [
                styles.dangerBtn,
                pressed && styles.dangerBtnPressed,
              ]}
            >
              <Text
                style={{
                  color: theme.isDark ? '#ff8080' : '#b00020',
                  fontWeight: '700',
                }}
              >
                Remove Photo
              </Text>
            </Pressable>
          </View>

          {/* Info Card */}
          <View
            style={[
              styles.card,
              {
                backgroundColor: theme.isDark ? '#000' : '#fff',
                borderColor: theme.isDark ? '#fff' : '#ddd',
                borderWidth: 1,
              },
            ]}
          >
            <Text
              style={[
                styles.cardTitle,
                { color: theme.isDark ? '#fff' : '#000' },
              ]}
            >
              User Information
            </Text>

            {[
              ['Username', userName, setUsername],
              ['First Name', firstName, setFirstName],
              ['Last Name', lastName, setLastName],
              ['Address', address, setAddress],
              ['Contact Number', contact, setContact],
            ].map(([label, value, setter], i) => (
              <View key={i} style={styles.fieldGroup}>
                <Text
                  style={[
                    styles.label,
                    { color: theme.isDark ? '#fff' : '#000' },
                  ]}
                >
                  {label}
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      color: theme.isDark ? '#fff' : '#000',
                      borderColor: theme.isDark ? '#fff' : '#ddd',
                      backgroundColor: theme.isDark ? '#000' : '#fff',
                    },
                  ]}
                  value={value}
                  onChangeText={setter}
                  placeholder={`Enter ${label.toLowerCase()}`}
                  placeholderTextColor={theme.isDark ? '#888' : '#666'}
                />
              </View>
            ))}

            <Pressable
              style={({ pressed }) => [
                styles.primaryBtn,
                pressed && styles.primaryBtnPressed,
                {
                  backgroundColor: theme.isDark ? '#fff' : '#000',
                },
              ]}
              onPress={saveProfile}
            >
              <Text
                style={{
                  color: theme.isDark ? '#000' : '#fff',
                  fontWeight: '700',
                }}
              >
                Save Profile
              </Text>
            </Pressable>
          </View>

          {/* Quick actions */}
          <Text
            style={[
              styles.sectionHeader,
              { color: theme.isDark ? '#fff' : '#000' },
            ]}
          >
            More
          </Text>

          {[
            ['Add Social Links', 'addSocialLinks'],
            ['Edit Travel Preferences', 'editTravelPreferences'],
            ['Add Past Experiences', 'addPastExperiences'],
            ['View Past Experiences', 'viewMyPastExperiences'],
            ['Manage Privacy', 'managePrivacy'],
          ].map(([label, screen], i) => (
            <Pressable
              key={i}
              style={({ pressed }) => [
                styles.navBtn,
                pressed && styles.navBtnPressed,
                {
                  borderColor: theme.isDark ? '#fff' : '#ddd',
                  borderWidth: 1,
                  backgroundColor: theme.isDark ? '#000' : '#fff',
                },
              ]}
              onPress={() => setScreen(screen)}
            >
              <Text
                style={{
                  color: theme.isDark ? '#fff' : '#000',
                  fontWeight: '600',
                }}
              >
                {label}
              </Text>
            </Pressable>
          ))}

          <Pressable
            onPress={() => setConfirmOpen(true)}
            style={({ pressed }) => [
              {
                backgroundColor: '#b00020',
                padding: 12,
                borderRadius: 10,
                alignItems: 'center',
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Text style={{ color: '#fff', fontWeight: '700' }}>
              Delete My Account
            </Text>
          </Pressable>
        </ScrollView>

        {/* Confirm Delete Modal */}
        {confirmOpen && (
          <>
            <Pressable
              onPress={() => !deleting && setConfirmOpen(false)}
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
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: theme.isDark ? '#000' : '#fff',
                borderTopLeftRadius: 16,
                borderTopRightRadius: 16,
                borderTopWidth: 1,
                borderColor: theme.isDark ? '#fff' : '#ddd',
                paddingHorizontal: 16,
                paddingTop: 14,
                paddingBottom: 24,
                shadowColor: '#000',
                shadowOpacity: 0.15,
                shadowRadius: 12,
                elevation: 8,
              }}
            >
              <Text
                style={{
                  textAlign: 'center',
                  fontWeight: '700',
                  marginBottom: 10,
                  color: theme.isDark ? '#fff' : '#000',
                }}
              >
                Delete account permanently?
              </Text>

              <View style={{ flexDirection: 'row', gap: 12 }}>
                {/* Cancel */}
                <Pressable
                  onPress={() => !deleting && setConfirmOpen(false)}
                  style={({ pressed }) => ({
                    flex: 1,
                    paddingVertical: 12,
                    borderRadius: 10,
                    borderWidth: 1,
                    borderColor: theme.isDark ? '#fff' : '#ccc',
                    alignItems: 'center',
                    opacity: pressed ? 0.8 : 1,
                    backgroundColor: theme.isDark ? '#fff' : '#fff',
                  })}
                  disabled={deleting}
                >
                  <Text
                    style={{
                      fontWeight: '600',
                      color: '#000', // Always black when bg is white
                    }}
                  >
                    Cancel
                  </Text>
                </Pressable>

                {/* Confirm */}
                <Pressable
                  onPress={actuallyDeleteAccount}
                  style={({ pressed }) => ({
                    flex: 1,
                    paddingVertical: 12,
                    borderRadius: 10,
                    alignItems: 'center',
                    opacity: pressed ? 0.8 : 1,
                    backgroundColor: '#b00020',
                  })}
                  disabled={deleting}
                >
                  <Text style={{ color: '#fff', fontWeight: '700' }}>
                    {deleting ? 'Deleting…' : 'Confirm'}
                  </Text>
                </Pressable>
              </View>
            </View>
          </>
        )}
      </SafeAreaView>
    </>
  );
}
