// import React, { useState, useContext } from 'react';
// import { Picker } from '@react-native-picker/picker';
// import {
//   SafeAreaView,
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   StatusBar,
// } from 'react-native';
// import styles from './styleSheets/FeedbackStyles';
// import { ScreenContext } from './App';
// import { useTheme } from './useTheme';
// import { Ionicons } from '@expo/vector-icons';

// export default function Feedback() {
//   const [title, setTitle] = useState('');
//   const [message, setMessage] = useState('');
//   const [feedbackType, setFeedbackType] = useState('general');
//   const { setScreen } = useContext(ScreenContext);
//   const theme = useTheme();

//   const handleSubmit = async () => {
    
//     if (!title.trim() || !message.trim()) {
//       console.warn('[feedback] validation failed: title/message empty');
//       return;
//     }
//    setScreen('home');
        
//     try {

//       console.log('[feedback] POST /feedback');
//       const response = await fetch('http://localhost:3000/feedback', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         // if your backend expects `feedback_type`, rename here:
//         body: JSON.stringify({ title, message, feedbackType }),
//       });
      
//       const raw = await response.text();
//       console.log('[feedback] status:', response.status, 'ok:', response.ok, 'body:', raw || '(empty)');

//       // Go home ONLY when status === 200
//       if (response.status === 200) {
         
//         return;
//       }

//       // Not 200 — explain why
//       console.warn('[feedback] did NOT navigate. Expected 200, got:', response.status);
//     } catch (err) {
//       console.error('[feedback] submit error:', err);
//     }
//   };

//   return (
//     <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
//       <StatusBar
//         barStyle={theme.text === '#fff' ? 'light-content' : 'dark-content'}
//         backgroundColor={theme.background}
//       />

//       {/* Simple header with back to home (like your other screens) */}
//       <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 8 }}>
//         <TouchableOpacity
//           onPress={() => setScreen('home')}
//           style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 6 }}
//         >
//           <Ionicons name="arrow-back" size={24} color={theme.text} />
//           <Text style={{ color: theme.text, marginLeft: 6, fontSize: 16 }}>Back</Text>
//         </TouchableOpacity>
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         <Text style={[styles.heading, { color: theme.text }]}>We Value Your Feedback!</Text>

//         <Text style={[styles.label, { color: theme.text }]}>Feedback Type</Text>
//         <View style={[styles.pickerContainer, { backgroundColor: theme.sectionBackground }]}>
//           <Picker
//             selectedValue={feedbackType}
//             onValueChange={(itemValue) => setFeedbackType(itemValue)}
//             style={[styles.picker, { color: theme.text }]}
//             dropdownIconColor={theme.text}
//           >
//             <Picker.Item label="General Feedback" value="general" />
//             <Picker.Item label="Bug Report" value="bug" />
//             <Picker.Item label="Feature Request" value="feature" />
//             <Picker.Item label="Scam Report" value="scam" />
//           </Picker>
//         </View>

//         <Text style={[styles.label, { color: theme.text }]}>Title</Text>
//         <TextInput
//           style={[
//             styles.input,
//             { backgroundColor: theme.sectionBackground, color: theme.text },
//           ]}
//           placeholder="Enter a short title"
//           placeholderTextColor={theme.text + '99'}
//           value={title}
//           onChangeText={setTitle}
//         />

//         <Text style={[styles.label, { color: theme.text }]}>Message</Text>
//         <TextInput
//           style={[
//             styles.input,
//             styles.textArea,
//             { backgroundColor: theme.sectionBackground, color: theme.text },
//           ]}
//           placeholder="Enter your feedback here"
//           placeholderTextColor={theme.text + '99'}
//           multiline
//           numberOfLines={6}
//           value={message}
//           onChangeText={setMessage}
//         />

//         <TouchableOpacity
//           style={[styles.button, { backgroundColor: theme.accent || '#4671b2' }]}
//           onPress={handleSubmit}
//         >
//           <Text style={[styles.buttonText, { color: theme.buttonText || '#fff' }]}>
//             Submit Feedback
//           </Text>
//         </TouchableOpacity>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }
// app/components/Feedback.jsx
import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import React, { useContext, useState } from 'react';
import {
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
import styles from './styleSheets/FeedbackStyles';
import { useTheme } from './useTheme';

export default function Feedback() {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [feedbackType, setFeedbackType] = useState('general');
  const { setScreen } = useContext(ScreenContext);
  const { theme } = useTheme();
  const backendBaseUrl = useSelector(selectBackendBaseUrl);
  const API = Platform.OS === 'web' ? 'http://localhost:3000' : backendBaseUrl;

  const handleSubmit = async () => {
    if (!title.trim() || !message.trim()) {
      Alert.alert('Missing Fields', 'Please enter both title and message.');
      return;
    }
  setScreen('home')
    try {
      const response = await fetch(`${API}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, message, feedbackType }),
      });

      if (response.status === 200) {
        Alert.alert('Success', 'Thank you for your feedback!', [
          { text: 'OK', onPress: () => setScreen('home') },
        ]);
      } else {
        Alert.alert(
          'Error',
          `Unexpected status: ${response.status}. Please try again later.`
        );
      }
    } catch (err) {
      console.error('[feedback] submit error:', err);
      Alert.alert('Error', 'Could not submit feedback. Please try again.');
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar
        barStyle={theme.text === '#fff' ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />

      {/* Back Button Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 12 }}>
        <TouchableOpacity
          onPress={() => setScreen('home')}
          style={{ flexDirection: 'row', alignItems: 'center', padding: 6 }}
        >
          <Ionicons name="arrow-back" size={24} color={theme.iconColor} />
          <Text style={{ color: theme.text, marginLeft: 6, fontSize: 16 }}>Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scrollContainer,
          { paddingBottom: 40, backgroundColor: theme.background },
        ]}
      >
        <Text
          style={[
            styles.heading,
            {
              color: theme.text,
              textShadowColor: theme.textShadowColor,
              textShadowOffset: { width: 0, height: 1 },
              textShadowRadius: 2,
            },
          ]}
        >
          We Value Your Feedback!
        </Text>

        {/* Feedback Type */}
        <Text style={[styles.label, { color: theme.text }]}>Feedback Type</Text>
        <View
          style={[
            styles.pickerContainer,
            {
              backgroundColor: theme.sectionBackground,
              borderColor: theme.sectionBorder,
              borderWidth: theme.isDark ? 1 : 0,
              borderRadius: 8,
            },
          ]}
        >
          <Picker
            selectedValue={feedbackType}
            onValueChange={(itemValue) => setFeedbackType(itemValue)}
            style={[styles.picker, { color: theme.text }]}
            dropdownIconColor={theme.iconColor}
          >
            <Picker.Item label="General Feedback" value="general" />
            <Picker.Item label="Bug Report" value="bug" />
            <Picker.Item label="Feature Request" value="feature" />
            <Picker.Item label="Scam Report" value="scam" />
          </Picker>
        </View>

        {/* Title */}
        <Text style={[styles.label, { color: theme.text }]}>Title</Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.sectionBackground,
              color: theme.text,
              borderColor: theme.sectionBorder,
              borderWidth: theme.isDark ? 1 : 0,
            },
          ]}
          placeholder="Enter a short title"
          placeholderTextColor={theme.text + '99'}
          value={title}
          onChangeText={setTitle}
        />

        {/* Message */}
        <Text style={[styles.label, { color: theme.text }]}>Message</Text>
        <TextInput
          style={[
            styles.input,
            styles.textArea,
            {
              backgroundColor: theme.sectionBackground,
              color: theme.text,
              borderColor: theme.sectionBorder,
              borderWidth: theme.isDark ? 1 : 0,
            },
          ]}
          placeholder="Enter your feedback here"
          placeholderTextColor={theme.text + '99'}
          multiline
          numberOfLines={6}
          value={message}
          onChangeText={setMessage}
        />

        {/* Submit Button */}
        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: theme.isDark ? '#5a7bd0' : '#4671b2',
              borderRadius: 8,
              marginTop: 10,
            },
          ]}
          onPress={handleSubmit}
        >
          <Text
            style={[
              styles.buttonText,
              { color: theme.isDark ? '#fff' : '#fff', fontWeight: '600' },
            ]}
          >
            Submit Feedback
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
