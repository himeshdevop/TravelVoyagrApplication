import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import styles from './styleSheets/ForgetPasswordPageStyles';
import { ScreenContext } from './App'; 

export default function ForgetPasswordPage() {
  const { setScreen } = useContext(ScreenContext); 
  const [otp, setOtp] = useState('');

  const handleConfirm = () => {
    console.log('Entered OTP:', otp);
    setScreen('home');
    // Add your confirmation logic here
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Don’t worry, we got you!</Text>

      <Text style={styles.label}>Enter the code sent to your email</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter OTP"
        value={otp}
        onChangeText={setOtp}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.button} onPress={handleConfirm}>
        <Text style={styles.buttonText}>Confirm</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
