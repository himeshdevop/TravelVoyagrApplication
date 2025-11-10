// components/NormalLogin.jsx
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { useContext, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
  SafeAreaView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSelector } from 'react-redux';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
import { ScreenContext } from './App';
import styles from './styleSheets/NormalLoginStyles';


import { useTheme } from './useTheme';

// Dynamically determine the host for native devices
const manifest = Constants.manifest || {};
const host = manifest.debuggerHost?.split(':')[0] || 'localhost';

export default function NormalLogin() {
  const { setScreen } = useContext(ScreenContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API_BASE_URL =
    Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  const toggleShow = () => setShowPass((v) => !v);

 
  const { theme } = useTheme();

  const handleLogin = async () => {
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || 'Login failed');
      } else {
        await AsyncStorage.setItem('sessionToken', data.token);
        await AsyncStorage.setItem('sessionExpiry', data.expiresAt);
        setScreen('home');
      }
    } catch (err) {
      console.error(err);
      setMessage('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Dynamic theme applied to StatusBar and SafeAreaView */}
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />
      <SafeAreaView
        style={[styles.safeContainer, { backgroundColor: theme.background }]}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setScreen('welcome')}
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color={theme.text} 
          />
        </TouchableOpacity>

        {/* Top Logo + Label */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../icons/travelvoyagr.png')}
            style={styles.logo}
          />
          <Image
            source={require('../icons/travelvoyagrLabel.png')}
            style={styles.logoLabel}
          />
        </View>

        {/* Form Fields */}
        <View style={styles.formContainer}>
          <Text style={styles.title}>Welcome Back!</Text>

          {/* Email */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.textInput}
                placeholder="example@mail.com"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>
          </View>

          {/* Password */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.textInput}
                placeholder="Password"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity onPress={toggleShow}>
                <Image
                  source={require('../icons/eye.png')}
                  style={styles.icon}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity
            style={styles.forgotContainer}
            onPress={() => setScreen('ForgetPassword1')}
          >
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Error Message */}
          {message ? <Text style={styles.errorText}>{message}</Text> : null}
        </View>

        {/* Login Button */}
        <View style={styles.buttonWrapper}>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={styles.loginButtonText}>Login</Text>
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
}
