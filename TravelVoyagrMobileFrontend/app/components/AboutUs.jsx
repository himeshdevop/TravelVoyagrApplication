
// import { Ionicons } from '@expo/vector-icons';
// import { useContext } from 'react';
// import {
//   SafeAreaView,
//   ScrollView,
//   StatusBar,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import { ScreenContext } from './App';
// import styles from './styleSheets/AboutUs';

// import { useTheme } from './useTheme';

// export default function AboutUs() {
//   const { setScreen } = useContext(ScreenContext);
//   const theme = useTheme();

//   return (
//     <>
//       <StatusBar
//         barStyle={theme.text === '#fff' ? 'light-content' : 'dark-content'}
//         backgroundColor={theme.background}
//         translucent={false}
//       />

//       <SafeAreaView style={[styles.safeContainer, { backgroundColor: theme.background }]}>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => setScreen('home')}
//         >
//           <Ionicons name="arrow-back" size={24} color={theme.text} />
//         </TouchableOpacity>

//         <ScrollView contentContainerStyle={styles.contentContainer}>
//           <Text
//             style={[
//               styles.heading,
//               {
//                 color: theme.text,
//                 textShadowColor: theme.textShadowColor,
//                 textShadowOffset: { width: 0, height: 1 },
//                 textShadowRadius: 2,
//               },
//             ]}
//           >
//             About Us
//           </Text>

//           <View style={styles.box}>
//             <Text style={[styles.sectionTitle, { color: theme.text }]}>Vision</Text>
//             <Text style={[styles.paragraph, { color: theme.text }]}>
//               To revolutionize the way people travel by fostering meaningful
//               connections and empowering adventurers to explore the world with
//               confidence, companionship, and shared purpose.
//             </Text>
//           </View>

//           <View style={styles.box}>
//             <Text style={[styles.sectionTitle, { color: theme.text }]}>Mission</Text>
//             <Text style={[styles.paragraph, { color: theme.text }]}>
//               We leverage cutting-edge AI and machine learning to seamlessly
//               connect travelers based on shared interests, locations, and
//               preferences. By prioritizing safety, inclusivity, and user-centric
//               design, we aim to create a global community where every journey is
//               enriched by collaboration, discovery, and unforgettable experiences.
//             </Text>
//           </View>

//           <View style={styles.box}>
//             <Text style={[styles.sectionTitle, { color: theme.text }]}>Meet the Team</Text>
//             <Text style={[styles.paragraph, { color: theme.text }]}>
//               Our team is a diverse group of passionate professionals united by
//               a shared vision: to redefine travel through technology and human
//               connection. With expertise spanning AI/ML development, user
//               experience design, cybersecurity, and project management, we
//               collaborate to deliver an innovative platform that prioritizes
//               safety, inclusivity, and adventure.
//             </Text>
//           </View>
//         </ScrollView>
//       </SafeAreaView>
//     </>
//   );
// }
// components/AboutUs.jsx
import { Ionicons } from '@expo/vector-icons';
import { useContext } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ScreenContext } from './App';
import styles from './styleSheets/AboutUs';
import { useTheme } from './useTheme';

export default function AboutUs() {
  const { setScreen } = useContext(ScreenContext);
  const { theme } = useTheme(); // ✅ FIXED destructuring

  return (
    <>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
        translucent={false}
      />

      <SafeAreaView style={[styles.safeContainer, { backgroundColor: theme.background }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setScreen('home')}
        >
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>

        <ScrollView contentContainerStyle={styles.contentContainer}>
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
            About Us
          </Text>

          <View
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
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Vision</Text>
            <Text style={[styles.paragraph, { color: theme.text }]}>
              To revolutionize the way people travel by fostering meaningful
              connections and empowering adventurers to explore the world with
              confidence, companionship, and shared purpose.
            </Text>
          </View>

          <View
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
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Mission</Text>
            <Text style={[styles.paragraph, { color: theme.text }]}>
              We leverage cutting-edge AI and machine learning to seamlessly
              connect travelers based on shared interests, locations, and
              preferences. By prioritizing safety, inclusivity, and user-centric
              design, we aim to create a global community where every journey is
              enriched by collaboration, discovery, and unforgettable experiences.
            </Text>
          </View>

          <View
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
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Meet the Team</Text>
            <Text style={[styles.paragraph, { color: theme.text }]}>
              Our team is a diverse group of passionate professionals united by
              a shared vision: to redefine travel through technology and human
              connection. With expertise spanning AI/ML development, user
              experience design, cybersecurity, and project management, we
              collaborate to deliver an innovative platform that prioritizes
              safety, inclusivity, and adventure.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}
