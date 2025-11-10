
import { Ionicons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import React, { useContext, useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ScreenContext } from './App';
import styles from './styleSheets/FAQsStyles';
import { useTheme } from './useTheme';

const faqs = [
  { question: 'How do I create an account?', answer: 'Tap on the "Sign Up" button and fill in your email, password, and preferences to create an account.' },
  { question: 'Is the app free to use?', answer: 'Yes, the app is completely free. All major features are available without any cost.' },
  { question: 'How does the matching algorithm work?', answer: 'We use AI to match users based on shared interests, preferences, and quiz responses.' },
  { question: 'How can I add my past travel experiences?', answer: 'Go to your profile > “Add Past Experiences” and input trip details and photos.' },
  { question: 'Can I edit my travel preferences later?', answer: 'Yes, go to “Manage Preferences” under your account settings to update them anytime.' },
  { question: 'How can I report or block a user?', answer: 'Visit the user’s profile and tap “Report” or “Block.” You may add a reason for admin review.' },
  { question: 'What is the compatibility score?', answer: 'It’s a percentage showing how closely your interests match with another user.' },
  { question: 'How do I reset my password?', answer: 'Tap “Forgot Password” on the login screen and follow the OTP steps to reset it.' },
  { question: 'How is my data protected?', answer: 'We use encrypted storage and secure login. You can also manage privacy settings.' },
  { question: 'Can I delete my account?', answer: 'Yes, go to Settings and choose “Delete Account.” All your data will be removed permanently.' },
];

export default function FAQs() {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const { setScreen } = useContext(ScreenContext);
  const { theme } = useTheme(); // ✅ FIXED destructuring

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const openPdf = async () => {
    try {
      await WebBrowser.openBrowserAsync('/User Manual – TravelVoygr - Version_ 1.pdf');
    } catch (error) {
      console.error('Failed to open PDF:', error);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />

      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => setScreen('home')}>
        <Ionicons name="arrow-back" size={24} color={theme.text} />
      </TouchableOpacity>

      <Text style={[styles.heading, { color: theme.text }]}>Frequently Asked Questions</Text>

      {/* User Manual Section */}
      <View
        style={[
          styles.headerContainer,
          { backgroundColor: theme.sectionBackground, borderColor: theme.sectionBorder, borderRadius: 8 },
        ]}
      >
        <TouchableOpacity onPress={openPdf} style={{ alignItems: 'center' }}>
          <Image
            source={require('../icons/userManual.png')}
            style={styles.headerImage}
          />
          <Text style={[styles.userManualTitle, { color: theme.text }]}>User Manual</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollArea}>
        {faqs.map((faq, index) => (
          <View
            key={index}
            style={[
              styles.box,
              {
                backgroundColor: theme.sectionBackground,
                borderColor: theme.sectionBorder,
                borderWidth: theme.isDark ? 1 : 0,
                borderRadius: 8,
              },
            ]}
          >
            <TouchableOpacity onPress={() => toggleExpand(index)}>
              <Text style={[styles.question, { color: theme.text }]}>{faq.question}</Text>
            </TouchableOpacity>
            {expandedIndex === index && (
              <Text style={[styles.answer, { color: theme.text }]}>{faq.answer}</Text>
            )}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
