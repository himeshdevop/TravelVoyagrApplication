// import React, { useContext } from 'react';
// import styles from './styleSheets/HelpPageStyles';
// import { Ionicons } from '@expo/vector-icons';
// import {
//   SafeAreaView,
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   StatusBar,
// } from 'react-native';
// import { ScreenContext } from './App';
// import { useTheme } from './useTheme';

// export default function HelpPage() {
//   const { setScreen } = useContext(ScreenContext);
//   const theme = useTheme();

//   const helpItems = [
//     {
//       question: 'How to create a trip?',
//       answer:
//         'Go to the Home tab and tap the "Add Trip" button. Fill in the required trip details and save.',
//     },
//     {
//       question: 'How to chat with travel buddies?',
//       answer:
//         'Open a trip you’ve joined and select "Group Chat" to communicate with other members.',
//     },
//     {
//       question: 'How to manage your account?',
//       answer:
//         'Go to Settings > Manage Account to update your profile, change password or deactivate your account.',
//     },
//     {
//       question: 'How do I report a user?',
//       answer:
//         'Visit the user profile and click "Report User" at the bottom. Fill out the report form and submit.',
//     },
//     {
//       question: 'How to reset password?',
//       answer:
//         'From the Login page, select "Forgot Password", enter your email, and follow the OTP instructions.',
//     },
//   ];

//   return (
//     <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
//       <StatusBar
//         barStyle={theme.text === '#fff' ? 'light-content' : 'dark-content'}
//         backgroundColor={theme.background}
//       />

//       {/* Back button */}
//       <TouchableOpacity
//         style={styles.backButton}
//         onPress={() => setScreen('home')}
//       >
//         <Ionicons name="arrow-back" size={24} color={theme.text} />
//       </TouchableOpacity>

//       <ScrollView style={styles.content}>
//         <Text style={[styles.heading, { color: theme.text }]}>Help & Support</Text>

//         {helpItems.map((item, index) => (
//           <View
//             key={index}
//             style={[styles.box, { backgroundColor: theme.sectionBackground }]}
//           >
//             <Text style={[styles.question, { color: theme.text }]}>{item.question}</Text>
//             <Text style={[styles.answer, { color: theme.text + 'CC' }]}>{item.answer}</Text>
//           </View>
//         ))}

//         <Text style={[styles.note, { color: theme.text + '99' }]}>
//           If you need further assistance, feel free to contact our support team through the Feedback Forum.
//         </Text>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }
// components/HelpPage.jsx
import { Ionicons } from '@expo/vector-icons';
import React, { useContext } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ScreenContext } from './App';
import styles from './styleSheets/HelpPageStyles';
import { useTheme } from './useTheme';

export default function HelpPage() {
  const { setScreen } = useContext(ScreenContext);
  const { theme } = useTheme(); // ✅ FIXED: destructure theme properly

  const helpItems = [
    {
      question: 'How to create a trip?',
      answer:
        'Go to the Home tab and tap the "Add Trip" button. Fill in the required trip details and save.',
    },
    {
      question: 'How to chat with travel buddies?',
      answer:
        'Open a trip you’ve joined and select "Group Chat" to communicate with other members.',
    },
    {
      question: 'How to manage your account?',
      answer:
        'Go to Settings > Manage Account to update your profile, change password or deactivate your account.',
    },
    {
      question: 'How do I report a user?',
      answer:
        'Visit the user profile and click "Report User" at the bottom. Fill out the report form and submit.',
    },
    {
      question: 'How to reset password?',
      answer:
        'From the Login page, select "Forgot Password", enter your email, and follow the OTP instructions.',
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />

      {/* Back button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => setScreen('home')}
      >
        <Ionicons name="arrow-back" size={24} color={theme.text} />
      </TouchableOpacity>

      <ScrollView style={styles.content}>
        <Text style={[styles.heading, { color: theme.text }]}>Help & Support</Text>

        {helpItems.map((item, index) => (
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
            <Text style={[styles.question, { color: theme.text }]}>
              {item.question}
            </Text>
            <Text style={[styles.answer, { color: theme.text + 'CC' }]}>
              {item.answer}
            </Text>
          </View>
        ))}

        <Text style={[styles.note, { color: theme.text + '99' }]}>
          If you need further assistance, feel free to contact our support team
          through the Feedback Forum.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
