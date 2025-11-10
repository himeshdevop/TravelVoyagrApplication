import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

import styles from './styleSheets/OTPUserAuthenticationStyles';

export default function OTPUserAuthentication() {
  const [otp, setOtp] = useState('');

  const handleSignup = () => {
    // Placeholder for signup logic
    console.log('OTP entered:', otp);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>To make sure it is you</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter the OTP code sent to you"
        value={otp}
        onChangeText={setOtp}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}
