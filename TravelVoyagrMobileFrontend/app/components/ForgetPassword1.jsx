import { Ionicons } from '@expo/vector-icons';
import { useContext, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSelector } from 'react-redux';
import { selectBackendBaseUrl } from '../../redux/backendAddressSlice';
import { ScreenContext } from './App';
import styles from './styleSheets/ForgetPassword1Styles';
import { useTheme } from './useTheme'; // ✅ added

const ENFORCE_STRONG_RULES = false;

export default function ForgetPassword1() {
  const { setScreen } = useContext(ScreenContext);
  const { theme } = useTheme(); // ✅ theme hook

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API = Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  // --- password rules ---
  const rules = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
    noSpace: !/\s/.test(password),
    match: confirmPassword.length > 0 && password === confirmPassword,
  };
  const strongOk =
    rules.length && rules.upper && rules.lower && rules.number && rules.special && rules.noSpace;

  const validatePw = () => {
    if (!password || !confirmPassword) return 'Enter and confirm your new password.';
    if (password !== confirmPassword) return 'Passwords do not match.';
    if (password.length < 8) return 'Password must be at least 8 characters.';
    if (ENFORCE_STRONG_RULES && !strongOk) return 'Please satisfy all password rules.';
    return null;
  };

  const handleSendOTP = async () => {
    if (!email) return Alert.alert('Missing', 'Please enter your email.');
    const pwErr = validatePw();
    if (pwErr) return Alert.alert('Password issue', pwErr);
    try {
      setLoading(true);
      const res = await fetch(`${API}/auth/forgot/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Failed to send OTP');
      setOtpSent(true);
      Alert.alert('OTP sent', 'Check your email for the code.');
    } catch (e) {
      Alert.alert('Error', e.message || 'Could not send OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email) return Alert.alert('Missing', 'Please enter your email.');
    try {
      setLoading(true);
      const res = await fetch(`${API}/auth/forgot/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Failed to resend OTP');
      Alert.alert('OTP resent', 'We sent you a new code.');
    } catch (e) {
      Alert.alert('Error', e.message || 'Could not resend OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndReset = async () => {
    const pwErr = validatePw();
    if (pwErr) return Alert.alert('Password issue', pwErr);
    if (!otp) return Alert.alert('Missing', 'Please enter the OTP.');
    try {
      setLoading(true);
      const body = {
        email: email.trim().toLowerCase(),
        otp: String(otp).trim(),
        new_password: password,
      };
      const res = await fetch(`${API}/auth/forgot/confirm`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const raw = await res.text();
      let json = null;
      try {
        json = raw ? JSON.parse(raw) : null;
      } catch {}
      if (!res.ok) {
        const msg = json?.error || raw || 'Verification failed';
        throw new Error(msg);
      }
      setScreen('login');
    } catch (e) {
      Alert.alert('Error', e.message || 'Could not verify OTP.');
    } finally {
      setLoading(false);
    }
  };

  const RuleItem = ({ ok, label }) => (
    <View style={styles.ruleRow}>
      <Ionicons
        name={ok ? 'checkmark-circle' : 'ellipse-outline'}
        size={18}
        color={ok ? theme.accent : theme.subText}
        style={styles.ruleIcon}
      />
      <Text style={[styles.ruleText, { color: ok ? theme.accent : theme.subText }]}>{label}</Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setScreen('login')}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={26} color={theme.text} />
        </TouchableOpacity>

        {/* Email */}
        <TextInput
          style={[
            styles.inputContainer,
            { color: theme.text, backgroundColor: theme.inputBg, borderColor: theme.border },
          ]}
          placeholder="Email"
          placeholderTextColor={theme.subText}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* New Password */}
        <View
          style={[
            styles.inputContainer,
            { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.inputBg, borderColor: theme.border },
          ]}
        >
          <TextInput
            style={[styles.input, { flex: 1, color: theme.text }]}
            placeholder="Enter new password"
            placeholderTextColor={theme.subText}
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? 'eye-off' : 'eye'}
              size={24}
              color={theme.subText}
            />
          </TouchableOpacity>
        </View>

        {/* Password Rules */}
        <View style={[styles.rulesBox, { backgroundColor: theme.card }]}>
          <RuleItem ok={rules.length} label="At least 8 characters" />
          <RuleItem ok={rules.upper} label="Contains uppercase (A-Z)" />
          <RuleItem ok={rules.lower} label="Contains lowercase (a-z)" />
          <RuleItem ok={rules.number} label="Contains number (0-9)" />
          <RuleItem ok={rules.special} label="Contains special character (!@#$…)" />
          <RuleItem ok={rules.noSpace} label="No spaces" />
        </View>

        {/* Confirm Password */}
        <View
          style={[
            styles.inputContainer,
            { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.inputBg, borderColor: theme.border },
          ]}
        >
          <TextInput
            style={[styles.input, { flex: 1, color: theme.text }]}
            placeholder="Confirm password"
            placeholderTextColor={theme.subText}
            secureTextEntry={!showConfirm}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
            <Ionicons
              name={showConfirm ? 'eye-off' : 'eye'}
              size={24}
              color={theme.subText}
            />
          </TouchableOpacity>
        </View>

        {/* Match Rule */}
        <View style={[styles.rulesBox, { backgroundColor: theme.card }]}>
          <RuleItem ok={rules.match} label="Passwords match" />
        </View>

        {/* OTP / Buttons */}
        {!otpSent ? (
          <TouchableOpacity
            style={[styles.button, { backgroundColor: theme.accent }]}
            onPress={handleSendOTP}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={theme.onPrimary} />
            ) : (
              <Text style={[styles.buttonText, { color: theme.onPrimary }]}>Send OTP</Text>
            )}
          </TouchableOpacity>
        ) : (
          <>
            <TextInput
              style={[
                styles.inputContainer,
                { color: theme.text, backgroundColor: theme.inputBg, borderColor: theme.border },
              ]}
              placeholder="Enter OTP"
              placeholderTextColor={theme.subText}
              value={otp}
              onChangeText={setOtp}
              keyboardType="number-pad"
            />

            <TouchableOpacity
              style={[styles.button, { backgroundColor: theme.accent }]}
              onPress={handleVerifyAndReset}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={theme.onPrimary} />
              ) : (
                <Text style={[styles.buttonText, { color: theme.onPrimary }]}>
                  Verify & Reset
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, { backgroundColor: theme.card, borderColor: theme.border, borderWidth: 1 }]}
              onPress={handleResend}
              disabled={loading}
            >
              <Text style={[styles.buttonText, { color: theme.text }]}>Resend OTP</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
