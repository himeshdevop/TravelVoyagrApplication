// /app/components/SignUpPage.jsx
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import * as ImagePicker from 'expo-image-picker';
import React, { useContext, useRef, useState, useEffect } from 'react';
import {
  Alert,
  Image,
  Platform,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { saveSignUp } from '../../redux/signupSlice';
import { ScreenContext } from './App';
import styles from './styleSheets/SignUpPageStyles';

import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';



export default function SignUpPage() {
  const { setScreen }  = useContext(ScreenContext);
  const dispatch       = useDispatch();

  // Flags & data from Redux
  const googleSignup       = useSelector(s => s.signupMethod?.googleSignup);
  const signupMethodEmail  = useSelector(s => s.signupMethod?.email);
  const signUpSliceEmail   = useSelector(s => s.signUp?.email);
  const storeFirstName     = useSelector(s => s.signUp?.firstName) || '';
  const storeLastName      = useSelector(s => s.signUp?.lastName)  || '';

  const googleEmail = (signupMethodEmail || signUpSliceEmail || '').trim();
  const nameLocked  = !!googleSignup; // lock fields when using Google

  const webInputRef = useRef(null);

  const today = new Date();
  const [firstName, setFirstName] = useState('');
  const [lastName,  setLastName]  = useState('');
  const [username,  setUsername]  = useState('');
  const [nicNumber, setNicNumber] = useState('');
  const [address,   setAddress]   = useState('');
  const [gender,    setGender]    = useState('');
  // phone digits WITHOUT country code; we’ll send `+94` + digits to backend
  const [contactDigits, setContactDigits] = useState('');
  const [day,       setDay]       = useState(today.getDate());
  const [month,     setMonth]     = useState(today.getMonth() + 1);
  const [year,      setYear]      = useState(today.getFullYear());
  const [birthTouched, setBirthTouched] = useState(false);
  const [profileImage, setProfileImage] = useState(null);

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API_BASE_URL =
    Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  // Prefill names from Redux and lock inputs for Google signups
  useEffect(() => {
    if (googleSignup) {
      if (storeFirstName) setFirstName(storeFirstName);
      if (storeLastName)  setLastName(storeLastName);
    }
  }, [googleSignup, storeFirstName, storeLastName]);

  const monthNames = [
    { label: 'January', value: 1 },
    { label: 'February', value: 2 },
    { label: 'March', value: 3 },
    { label: 'April', value: 4 },
    { label: 'May', value: 5 },
    { label: 'June', value: 6 },
    { label: 'July', value: 7 },
    { label: 'August', value: 8 },
    { label: 'September', value: 9 },
    { label: 'October', value: 10 },
    { label: 'November', value: 11 },
    { label: 'December', value: 12 },
  ];

  const fmtBirthDate = () => {
    const mm = String(month).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${year}-${mm}-${dd}`;
  };

  const calcAge = (y, m, d) => {
    const now = new Date();
    let age = now.getFullYear() - y;
    const mDiff = (now.getMonth() + 1) - m;
    const dDiff = now.getDate() - d;
    if (mDiff < 0 || (mDiff === 0 && dDiff < 0)) age--;
    return age;
  };

  const isUnder18 = calcAge(year, month, day) < 18;
  const showUnder18 = birthTouched && isUnder18;

  const onWebFileChange = e => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) {
      Alert.alert('Too large', 'Max 25 MB.');
      return;
    }
    const uri = URL.createObjectURL(file);
    setProfileImage({
      uri,
      name: file.name,
      mimeType: file.type,
      webFile: file,
    });
  };

  const pickImage = async () => {
    if (Platform.OS === 'web') {
      webInputRef.current?.click();
      return;
    }

    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Photo permissions are required.');
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.7,
      });
      if (result.canceled) return;
      const asset = result.assets[0];
      if (!asset?.uri) return;

      let { uri } = asset;
      let name = asset.fileName ?? uri.split('/').pop() ?? 'avatar.jpg';
      const ext = (name.split('.').pop() || 'jpg').toLowerCase();
      const mimeType = `image/${ext === 'jpg' ? 'jpeg' : ext}`;

      setProfileImage({ uri, name, mimeType, webFile: null });
    } catch (err) {
      Alert.alert('Error picking image', err.message);
    }
  };

  // --- NIC handling: allow either 12 digits OR 9 digits + 'V' (uppercase). ---
  const handleNicChange = (text) => {
    let t = (text || '').toUpperCase().replace(/\s+/g, '');
    // keep only digits and 'V'
    t = t.replace(/[^0-9V]/g, '');
    const endsWithV = /V$/.test(t);
    const digitsOnly = t.replace(/V/g, '');

    let next = '';
    if (endsWithV) {
      // 9 digits + V
      next = digitsOnly.slice(0, 9) + 'V';
    } else {
      // up to 12 digits
      next = digitsOnly.slice(0, 12);
    }
    setNicNumber(next);
  };

  const nicValid = /^\d{12}$|^\d{9}V$/.test(nicNumber);

  // --- Phone handling: show +94, accept 9 digits; if leading 0 entered, drop it. ---
  const handlePhoneChange = (text) => {
    let digits = (text || '').replace(/\D/g, '');
    if (digits.startsWith('0')) digits = digits.slice(1);
    digits = digits.slice(0, 9);
    setContactDigits(digits);
  };

  const phoneValid = contactDigits.length === 9;
  const contactFull = contactDigits ? `+94${contactDigits}` : '';

  const submitGoogleSignup = async () => {
    try {
      console.log('Starting Google signup submission...');
      console.log('googleSignup flag:', googleSignup);
      console.log('Email from signupMethod slice:', signupMethodEmail);
      console.log('Email from signUp slice:', signUpSliceEmail);
      console.log('Effective Google email:', googleEmail);

      if (!googleEmail) {
        console.log('Missing email. Aborting Google signup submit.');
        Alert.alert('Missing email', 'Google email was not found. Please sign in with Google again.');
        return;
      }

      const fd = new FormData();
      fd.append('username', username.trim());
      fd.append('nic_number', nicNumber.trim());
      fd.append('first_name', firstName.trim());
      fd.append('last_name', lastName.trim());
      fd.append('email', googleEmail.trim());
      fd.append('contact_number', contactFull);
      fd.append('address', address.trim());
      fd.append('gender', gender);
      fd.append('birth_date', fmtBirthDate());
      fd.append('googleSignup', 'true');

      if (profileImage) {
        if (Platform.OS === 'web' && profileImage.webFile) {
          console.log('Adding profileImage (web):', profileImage.name);
          fd.append('profileImage', profileImage.webFile, profileImage.name || 'avatar.jpg');
        } else {
          console.log('Adding profileImage (native):', profileImage.name, profileImage.uri);
          fd.append('profileImage', {
            uri: profileImage.uri,
            name: profileImage.name || 'avatar.jpg',
            type: profileImage.mimeType || 'image/jpeg',
          });
        }
      } else {
        console.log('No profile image selected.');
      }

      console.log('Sending signup request to:', `${API_BASE_URL}/auth/signup`);

      const res = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        body: fd, // do not set Content-Type manually
      });

      console.log('Response status:', res.status);

      const text = await res.text();
      console.log('Raw response text:', text);

      let data;
      try {
        data = JSON.parse(text);
      } catch (jsonErr) {
        console.error('Failed to parse JSON:', jsonErr);
        throw new Error('Invalid JSON response from server.');
      }

      console.log('Parsed response data:', data);

      if (!res.ok) {
        throw new Error(data.error || 'Signup failed');
      }

      if (data.token) {
        console.log('Session token received:', data.token);
        await AsyncStorage.setItem('sessionToken', data.token);
      } else {
        console.log('No token present in response.');
      }

      console.log('Signup success, navigating to welcome page.');
      setScreen('QuizPage');
    } catch (err) {
      console.error('Signup error:', err);
      Alert.alert('Signup error', err.message);
    }
  };

  const handleNext = async () => {
    // Save step-1 fields to Redux
    dispatch(saveSignUp({
      firstName,
      lastName,
      username,
      nicNumber,
      address,
      gender,
      contact: contactFull,
      birthDate: { day, month, year },
      profilePicture: profileImage,
      email: signUpSliceEmail || '',
    }));

    if (googleSignup) {
      await submitGoogleSignup();
    } else {
      setScreen('SignUp2');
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

      <SafeAreaView style={styles.container}>
        <TouchableOpacity
          style={styles.profileImageContainer}
          onPress={pickImage}
        >
          {profileImage ? (
            <Image
              source={{ uri: profileImage.uri }}
              style={styles.profileImage}
            />
          ) : (
            <Ionicons name="add-circle-outline" size={80} color="#888" />
          )}
        </TouchableOpacity>

        {/* First / Last Name — prefilled & locked for Google signups */}
        <TextInput
          style={[styles.input, nameLocked && styles.inputLocked]}
          placeholder="First Name"
          value={firstName}
          onChangeText={setFirstName}
          editable={!nameLocked}
          selectTextOnFocus={!nameLocked}
          autoCapitalize="words"
        />
        <TextInput
          style={[styles.input, nameLocked && styles.inputLocked]}
          placeholder="Last Name"
          value={lastName}
          onChangeText={setLastName}
          editable={!nameLocked}
          selectTextOnFocus={!nameLocked}
          autoCapitalize="words"
        />

        <TextInput
          style={styles.input}
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />

        {/* NIC (12 digits OR 9 digits + V) */}
        <TextInput
          style={[
            styles.input,
            nicNumber && !nicValid && { borderColor: 'red' },
          ]}
          placeholder="NIC Number"
          value={nicNumber}
          onChangeText={handleNicChange}
          autoCapitalize="characters"
        />
        {nicNumber && !nicValid && (
          <Text style={{ color: 'red', marginTop: -4, marginBottom: 6 }}>
            NIC must be 12 digits, or 9 digits followed by V.
          </Text>
        )}

        <View style={styles.inputWithIcon}>
          <TextInput
            style={{ flex: 1 }}
            placeholder="Home Address"
            value={address}
            onChangeText={setAddress}
          />
          <TouchableOpacity onPress={() => { /* geolocation stub */ }}>
            <Ionicons name="location-outline" size={24} color="green" />
          </TouchableOpacity>
        </View>

        {/* Birthday (show red if under 18) */}
        <View
          style={[
            styles.pickerContainer,
            showUnder18 && { borderColor: 'red', borderWidth: 1, borderRadius: 8, padding: 6 },
          ]}
        >
          <Picker
            selectedValue={day}
            onValueChange={(v) => { setDay(v); setBirthTouched(true); }}
            style={styles.picker}
          >
            {Array.from({ length: 31 }, (_, i) => (
              <Picker.Item key={i + 1} label={`${i + 1}`} value={i + 1} />
            ))}
          </Picker>
          <Picker
            selectedValue={month}
            onValueChange={(v) => { setMonth(v); setBirthTouched(true); }}
            style={styles.picker}
          >
            {monthNames.map(m => (
              <Picker.Item key={m.value} label={m.label} value={m.value} />
            ))}
          </Picker>
          <Picker
            selectedValue={year}
            onValueChange={(v) => { setYear(v); setBirthTouched(true); }}
            style={styles.picker}
          >
            {Array.from({ length: today.getFullYear() - 1910 + 1 }, (_, i) => {
              const y = 1910 + i;
              return <Picker.Item key={y} label={`${y}`} value={y} />;
            })}
          </Picker>
        </View>
        {showUnder18 && (
          <Text style={{ color: 'red', marginTop: -4, marginBottom: 6 }}>
            You must be at least 18 years old.
          </Text>
        )}

        <View style={styles.pickerContainer}>
          <Picker selectedValue={gender} onValueChange={setGender} style={styles.picker}>
            <Picker.Item label="Select Gender" value="" />
            <Picker.Item label="Male" value="male" />
            <Picker.Item label="Female" value="female" />
            <Picker.Item label="Other" value="other" />
          </Picker>
        </View>

        {/* Phone: show +94 prefix, accept 9 digits; drop any leading 0 */}
        <View style={[styles.inputWithIcon, !phoneValid && contactDigits && { borderColor: 'red' }]}>
          <View style={{ paddingHorizontal: 8, justifyContent: 'center' }}>
            <Text style={{ fontWeight: 'bold' }}>+94</Text>
          </View>
          <TextInput
            style={{ flex: 1 }}
            placeholder="Phone (9 digits)"
            keyboardType="phone-pad"
            value={contactDigits}
            onChangeText={handlePhoneChange}
            maxLength={10} // users might type a 0; we'll remove it in handler
          />
        </View>
        {!phoneValid && contactDigits !== '' && (
          <Text style={{ color: 'red', marginTop: -4, marginBottom: 6 }}>
            Enter 9 digits (without leading 0). We’ll save it as {contactDigits ? `+94${contactDigits}` : '+94XXXXXXXXX'}.
          </Text>
        )}

        <Text style={styles.text}>Already have an account?</Text>
        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => setScreen('login')}
        >
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}
          disabled={showUnder18 || (nicNumber !== '' && !nicValid) || (contactDigits !== '' && !phoneValid)}
        >
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </>
  );
}
