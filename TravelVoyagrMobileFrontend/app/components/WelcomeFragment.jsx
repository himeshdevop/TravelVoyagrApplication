import AsyncStorage from '@react-native-async-storage/async-storage';
import * as AuthSession from 'expo-auth-session';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { useContext, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  SafeAreaView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
import { setGoogleSignup } from '../../redux/signupMethodSlice';
import { setEmail, setFirstName, setLastName } from '../../redux/signupSlice';
import { ScreenContext } from './App';
import styles from './styleSheets/WelcomeFragmentStyles';
import { useTheme } from './useTheme'; // ✅ Added

WebBrowser.maybeCompleteAuthSession();

export default function WelcomeFragment() {
  const { setScreen } = useContext(ScreenContext);
  const dispatch = useDispatch();
  const [googleMode, setGoogleMode] = useState(null);
  const [loading, setLoading] = useState(false);
  const { isDarkTheme } = useTheme(); // ✅ detect dark mode

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API_BASE_URL =
    Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  // Reset google-signup flag on mount
  useEffect(() => {
    dispatch(setGoogleSignup(false));
  }, [dispatch]);

  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId:
      '749611836752-4t6eung3897rtgqv2hsfl48gv7428iac.apps.googleusercontent.com',
    webClientId:
      '749611836752-4t6eung3897rtgqv2hsfl48gv7428iac.apps.googleusercontent.com',
    iosClientId:
      '749611836752-4t6eung3897rtgqv2hsfl48gv7428iac.apps.googleusercontent.com',
    scopes: ['profile', 'email'],
    redirectUri: AuthSession.makeRedirectUri({ useProxy: true }),
  });

  useEffect(() => {
    if (response?.type === 'success') {
      const { accessToken } = response.authentication;
      (async () => {
        setLoading(true);
        try {
          const userInfoRes = await fetch(
            'https://www.googleapis.com/userinfo/v2/me',
            { headers: { Authorization: `Bearer ${accessToken}` } }
          );
          const user = await userInfoRes.json();
          if (!user.verified_email) {
            Alert.alert('Error', 'Google account not verified');
            return;
          }

          const firstName =
            user.given_name || (user.name ? user.name.split(' ')[0] : '');
          const lastName =
            user.family_name ||
            (user.name ? user.name.split(' ').slice(1).join(' ') : '');

          dispatch(setEmail(user.email));
          dispatch(setFirstName(firstName));
          dispatch(setLastName(lastName));

          if (googleMode === 'signup') {
            dispatch(setGoogleSignup(true));
            setScreen('SignUp');
          } else {
            const res = await fetch(`${API_BASE_URL}/auth/login`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ email: user.email, googleLogin: true }),
            });
            const data = await res.json();
            if (!res.ok) {
              Alert.alert('Login failed', data.error || 'Unknown error');
            } else {
              await AsyncStorage.setItem('sessionToken', data.token);
              await AsyncStorage.setItem('sessionExpiry', data.expiresAt);
              setScreen('home');
            }
          }
        } catch (err) {
          console.error('Google auth error', err);
          Alert.alert('Error', 'Failed to complete Google authentication');
        } finally {
          setLoading(false);
        }
      })();
    }
  }, [response, googleMode, dispatch, setScreen]);

  // 🎨 Theme colors
  const bgColor = isDarkTheme ? '#000' : '#fff';
  const textColor = isDarkTheme ? '#fff' : '#000';
  const subTextColor = isDarkTheme ? '#aaa' : '#666';
  const buttonBg = isDarkTheme ? '#444' : '#e6e6e6'; // ✅ Light mode = light grey
  const buttonText = isDarkTheme ? '#fff' : '#000';  // ✅ black text in light mode

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: bgColor,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ActivityIndicator size="large" color={textColor} />
      </View>
    );
  }

  return (
    <>
      <StatusBar
        barStyle={isDarkTheme ? 'light-content' : 'dark-content'}
        backgroundColor={bgColor}
      />
      <SafeAreaView
        style={[styles.safeContainer, { backgroundColor: bgColor }]}
      >
        <View style={[styles.container, { backgroundColor: bgColor }]}>
          {/* Logo and Label */}
          <Image
            source={require('../icons/travelvoyagr.png')}
            style={styles.topLogo}
          />
          <Image
            source={require('../icons/travelvoyagrLabel.png')}
            style={styles.topLabel}
          />

          <Text style={[styles.title, { color: textColor }]}>Welcome</Text>
          <Text style={[styles.subtitle, { color: subTextColor }]}>
            Let’s get travelling!
          </Text>

          {/* Normal Login / Signup Buttons */}
          <TouchableOpacity
            style={[styles.buttonCommon, { backgroundColor: buttonBg }]}
            onPress={() => setScreen('login')}
          >
            <Text style={[styles.buttonText, { color: buttonText }]}>
              Login
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.buttonCommon, { backgroundColor: buttonBg }]}
            onPress={() => setScreen('SignUp')}
          >
            <Text style={[styles.buttonText, { color: buttonText }]}>
              Sign Up
            </Text>
          </TouchableOpacity>

          <Text style={[styles.orSeparator, { color: subTextColor }]}>
            — or —
          </Text>

          {/* Google Login */}
          <TouchableOpacity
            style={[
              styles.buttonCommon,
              {
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: isDarkTheme ? '#222' : '#fff',
                borderWidth: 1,
                borderColor: isDarkTheme ? '#555' : '#ddd',
              },
            ]}
            onPress={() => {
              setGoogleMode('login');
              promptAsync({ showInRecents: true });
            }}
          >
            <Image
              source={require('../icons/googleIcon.png')}
              style={styles.googleIcon}
            />
            <Text
              style={[
                styles.buttonText,
                {
                  color: isDarkTheme ? '#fff' : '#000',
                  marginLeft: 8,
                },
              ]}
            >
              Login with Google
            </Text>
          </TouchableOpacity>

          {/* Google Signup */}
          <TouchableOpacity
            style={[
              styles.buttonCommon,
              {
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: isDarkTheme ? '#222' : '#fff',
                borderWidth: 1,
                borderColor: isDarkTheme ? '#555' : '#ddd',
              },
            ]}
            onPress={() => {
              setGoogleMode('signup');
              promptAsync({ showInRecents: true });
            }}
          >
            <Image
              source={require('../icons/googleIcon.png')}
              style={styles.googleIcon}
            />
            <Text
              style={[
                styles.buttonText,
                {
                  color: isDarkTheme ? '#fff' : '#000',
                  marginLeft: 8,
                },
              ]}
            >
              Sign Up with Google
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
}
