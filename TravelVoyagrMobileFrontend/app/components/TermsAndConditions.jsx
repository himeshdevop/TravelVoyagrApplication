// import React, { useContext } from 'react';
// import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
// import { ScreenContext } from './App';
// import styles from './styleSheets/TermsAndConditionsStyles';

// import { useTheme } from './useTheme'; 

// export default function TermsAndConditions() {
//   const { setScreen } = useContext(ScreenContext);
//   const theme = useTheme(); 

//   return (

//     <ScrollView contentContainerStyle={[styles.container, { backgroundColor: theme.background }]}>
      
    
//       <Text style={[styles.heading, { color: theme.text }]}>Terms & Conditions</Text>

//       <Text style={[styles.sectionTitle, { color: theme.text }]}>1. Acceptance of Terms</Text>
//       <Text style={[styles.text, { color: theme.text }]}>
//         By accessing and using our mobile application, you agree to be bound by these terms and conditions. If you do not agree, please refrain from using the app.
//       </Text>

//       <Text style={[styles.sectionTitle, { color: theme.text }]}>2. User Responsibilities</Text>
//       <Text style={[styles.text, { color: theme.text }]}>
//         Users must provide accurate personal information and must not engage in any form of harassment, misinformation, or abuse. Violations will result in suspension.
//       </Text>

//       <Text style={[styles.sectionTitle, { color: theme.text }]}>3. Data Privacy</Text>
//       <Text style={[styles.text, { color: theme.text }]}>
//         We take your data seriously. Your personal information is encrypted and not shared with any third-party services without explicit consent.
//       </Text>

//       <Text style={[styles.sectionTitle, { color: theme.text }]}>4. Account Suspension</Text>
//       <Text style={[styles.text, { color: theme.text }]}>
//         We reserve the right to terminate accounts that violate our policies or engage in behavior that threatens the safety of other users.
//       </Text>

//       <Text style={[styles.sectionTitle, { color: theme.text }]}>5. Updates and Revisions</Text>
//       <Text style={[styles.text, { color: theme.text }]}>
//         These terms may be updated occasionally. Users will be notified of significant changes, and continued use implies acceptance of the revised terms.
//       </Text>

//       <Text style={[styles.sectionTitle, { color: theme.text }]}>6. Contact</Text>
//       <Text style={[styles.text, { color: theme.text }]}>
//         For questions or concerns, please reach out to our support team at support@travelvoyagr.com.
//       </Text>

//       <TouchableOpacity
//         style={styles.backButton}
//         onPress={() => setScreen('SettingsPage')}
//       >
//         <Text style={[styles.backButtonText, { color: theme.text }]}>← Back to Settings</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// }
// components/TermsAndConditions.jsx
import React, { useContext } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { ScreenContext } from './App';
import styles from './styleSheets/TermsAndConditionsStyles';
import { useTheme } from './useTheme';

export default function TermsAndConditions() {
  const { setScreen } = useContext(ScreenContext);
  const { theme } = useTheme(); // ✅ FIXED: destructure theme properly

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        {
          backgroundColor: theme.background,
          paddingHorizontal: 20,
          paddingBottom: 40,
        },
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
        Terms & Conditions
      </Text>

      <View
        style={{
          backgroundColor: theme.sectionBackground,
          borderColor: theme.sectionBorder,
          borderWidth: theme.isDark ? 1 : 0,
          borderRadius: 10,
          padding: 16,
          marginBottom: 20,
        }}
      >
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          1. Acceptance of Terms
        </Text>
        <Text style={[styles.text, { color: theme.text }]}>
          By accessing and using our mobile application, you agree to be bound by
          these terms and conditions. If you do not agree, please refrain from
          using the app.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          2. User Responsibilities
        </Text>
        <Text style={[styles.text, { color: theme.text }]}>
          Users must provide accurate personal information and must not engage in
          any form of harassment, misinformation, or abuse. Violations will
          result in suspension.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          3. Data Privacy
        </Text>
        <Text style={[styles.text, { color: theme.text }]}>
          We take your data seriously. Your personal information is encrypted and
          not shared with any third-party services without explicit consent.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          4. Account Suspension
        </Text>
        <Text style={[styles.text, { color: theme.text }]}>
          We reserve the right to terminate accounts that violate our policies or
          engage in behavior that threatens the safety of other users.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          5. Updates and Revisions
        </Text>
        <Text style={[styles.text, { color: theme.text }]}>
          These terms may be updated occasionally. Users will be notified of
          significant changes, and continued use implies acceptance of the
          revised terms.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          6. Contact
        </Text>
        <Text style={[styles.text, { color: theme.text }]}>
          For questions or concerns, please reach out to our support team at
          support@travelvoyagr.com.
        </Text>
      </View>

      <TouchableOpacity
        style={[
          styles.backButton,
          {
            backgroundColor: theme.sectionBackground,
            borderColor: theme.sectionBorder,
            borderWidth: theme.isDark ? 1 : 0,
            borderRadius: 8,
            padding: 10,
            alignSelf: 'center',
          },
        ]}
        onPress={() => setScreen('SettingsPage')}
      >
        <Text style={[styles.backButtonText, { color: theme.text }]}>
          ← Back to Settings
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
