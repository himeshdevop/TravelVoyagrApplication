import React, { useContext, useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSelector, useDispatch } from 'react-redux';
import { setEmail } from '../../redux/signupSlice';
import { ScreenContext } from './App';
import styles from './styleSheets/SignUp2Styles';

import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';




export default function SignUp2() {
  const { setScreen } = useContext(ScreenContext);
  const dispatch      = useDispatch();
  const signUpData    = useSelector(s => s.signUp);

  const [email, setLocalEmail]                = useState('');
  const [password, setPassword]               = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword]       = useState(false);
  const [showConfirm, setShowConfirm]         = useState(false);
  const [otpRequested, setOtpRequested]       = useState(false);
  const [otp, setOtp]                         = useState('');
  const [loading, setLoading]                 = useState(false);
  const [message, setMessage]                 = useState('');
  const [pwFocused, setPwFocused]             = useState(false);

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API_BASE_URL =
    Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  const {
    firstName,
    lastName,
    username,
    nicNumber,
    address,
    gender,
    contact,
    birthDate,
    profilePicture,
  } = signUpData;

  const saveEmail = e => {
    setLocalEmail(e);
    dispatch(setEmail(e));
  };

  const handleVerifyEmail = async () => {
    if (!email) {
      setMessage('Please enter an email');
      return;
    }
    if (password !== confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      const form = new FormData();
      form.append('username',        username);
      form.append('nic_number',      nicNumber);
      form.append('first_name',      firstName);
      form.append('last_name',       lastName);
      form.append('email',           email);
      form.append('contact_number',  contact);
      form.append('address',         address);
      form.append('gender',          gender);
      form.append(
        'birth_date',
        `${birthDate.year}-${String(birthDate.month).padStart(2,'0')}-${String(birthDate.day).padStart(2,'0')}`
      );
      form.append('password',        password);

      if (profilePicture) {
        if (profilePicture.webFile) {
          form.append('profileImage', profilePicture.webFile);
        } else {
          form.append('profileImage', {
            uri:  profilePicture.uri,
            name: profilePicture.name,
            type: profilePicture.mimeType,
          });
        }
      }

      const resp = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        body:   form,
      });
      const data = await resp.json();
      if (resp.ok) {
        setOtpRequested(true);
        setMessage('OTP sent. Check your email.');
      } else {
        setMessage(data.error || 'Signup failed');
      }
    } catch {
      setMessage('Network error');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setLoading(true);
    setMessage('');
    try {
      const resp = await fetch(`${API_BASE_URL}/auth/resend-otp`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ email }),
      });
      const data = await resp.json();
      setMessage(data.message || data.error || 'Resend failed');
    } catch {
      setMessage('Network error');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmOtp = async () => {
    if (!otp) {
      setMessage('Enter the OTP');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      const resp = await fetch(`${API_BASE_URL}/auth/confirm-otp`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ email, otp }),
      });
      const data = await resp.json();
      if (resp.ok) {
        await AsyncStorage.setItem('sessionToken',  data.token);
        await AsyncStorage.setItem('sessionExpiry', data.expiresAt);
        setScreen('QuizPage');
      } else {
        setMessage(data.error || 'Invalid or expired OTP');
      }
    } catch {
      setMessage('Network error');
    } finally {
      setLoading(false);
    }
  };

  const criteria = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[!@#$%^&*()_\-+={[}\]|:;"'<>,.?/~`\\]/.test(password),
  };
  const showCriteria = pwFocused || password.length > 0;

  return (
    <SafeAreaView style={styles.container}>
      {!otpRequested ? (
        <>
          <Text style={styles.heading}>Let’s setup your credentials!</Text>

          <TextInput
            style={styles.input}
            placeholder="Email Address"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={saveEmail}
          />

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputBare}
              placeholder="Enter new password"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
              onFocus={() => setPwFocused(true)}
              onBlur={() => setPwFocused(false)}
            />
            <TouchableOpacity onPress={() => setShowPassword(v => !v)}>
              <Ionicons
                name={showPassword ? 'eye-off' : 'eye'}
                size={22}
                color="#6B7280"
              />
            </TouchableOpacity>
          </View>

          {showCriteria && (
            <View style={styles.criteriaBox}>
              <View style={styles.criteriaRow}>
                <Ionicons
                  name={criteria.length ? 'checkmark-circle' : 'ellipse-outline'}
                  size={18}
                  color={criteria.length ? '#10B981' : '#9CA3AF'}
                  style={styles.criteriaIcon}
                />
                <Text style={[styles.criteriaText, criteria.length && styles.criteriaMet]}>
                  8+ characters
                </Text>
              </View>
              <View style={styles.criteriaRow}>
                <Ionicons
                  name={criteria.upper ? 'checkmark-circle' : 'ellipse-outline'}
                  size={18}
                  color={criteria.upper ? '#10B981' : '#9CA3AF'}
                  style={styles.criteriaIcon}
                />
                <Text style={[styles.criteriaText, criteria.upper && styles.criteriaMet]}>
                  Uppercase letter (A–Z)
                </Text>
              </View>
              <View style={styles.criteriaRow}>
                <Ionicons
                  name={criteria.lower ? 'checkmark-circle' : 'ellipse-outline'}
                  size={18}
                  color={criteria.lower ? '#10B981' : '#9CA3AF'}
                  style={styles.criteriaIcon}
                />
                <Text style={[styles.criteriaText, criteria.lower && styles.criteriaMet]}>
                  Lowercase letter (a–z)
                </Text>
              </View>
              <View style={styles.criteriaRow}>
                <Ionicons
                  name={criteria.number ? 'checkmark-circle' : 'ellipse-outline'}
                  size={18}
                  color={criteria.number ? '#10B981' : '#9CA3AF'}
                  style={styles.criteriaIcon}
                />
                <Text style={[styles.criteriaText, criteria.number && styles.criteriaMet]}>
                  Number (0–9)
                </Text>
              </View>
              <View style={styles.criteriaRow}>
                <Ionicons
                  name={criteria.special ? 'checkmark-circle' : 'ellipse-outline'}
                  size={18}
                  color={criteria.special ? '#10B981' : '#9CA3AF'}
                  style={styles.criteriaIcon}
                />
                <Text style={[styles.criteriaText, criteria.special && styles.criteriaMet]}>
                  Special character (!@#$…)
                </Text>
              </View>
            </View>
          )}

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputBare}
              placeholder="Confirm password"
              secureTextEntry={!showConfirm}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
            <TouchableOpacity onPress={() => setShowConfirm(v => !v)}>
              <Ionicons
                name={showConfirm ? 'eye-off' : 'eye'}
                size={22}
                color="#6B7280"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={handleVerifyEmail}
            disabled={loading}
          >
            {loading
              ? <ActivityIndicator/>
              : <Text style={styles.buttonText}>Verify Email</Text>}
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={styles.heading}>Enter the OTP</Text>
          <TextInput
            style={styles.input}
            placeholder="6-digit code"
            keyboardType="number-pad"
            value={otp}
            onChangeText={setOtp}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={handleConfirmOtp}
            disabled={loading}
          >
            {loading
              ? <ActivityIndicator/>
              : <Text style={styles.buttonText}>Confirm OTP</Text>}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.resendButton}
            onPress={handleResendOtp}
            disabled={loading}
          >
            {loading
              ? <ActivityIndicator/>
              : <Text style={styles.resendButtonText}>Resend OTP</Text>}
          </TouchableOpacity>
        </>
      )}
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </SafeAreaView>
  );
}
