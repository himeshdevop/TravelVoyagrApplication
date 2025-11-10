// // App.jsx
// import React, { createContext, useMemo, useState } from 'react';
// import { StyleSheet } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import AboutUs from './AboutUs';
// import AddPastExperiences from './AddPastExperiences';
// import AddSocialLinks from './AddSocialLinks';
// import ChatListFragment from './ChatListFragment';
// import ChatWindow from './ChatWindow';
// import DetailedTrip from './DetailedTrip';
// import EditTravelPreferences from './EditTravelPreferences';
// import EditTrip from './EditTrip';
// import Faqs from './Faqs';
// import Feedback from './Feedback';
// import ForgetPassword1 from './ForgetPassword1';
// import ForgetPasswordPage from './ForgetPasswordPage';
// import HelpPage from './HelpPage';
// import HomeFragment from './HomeFragment';
// import ManageAccount from './ManageAccount';
// import ManagePrivacy from './ManagePrivacy';
// import MutualMembers from './MutualMembers';
// import MyTrips from './MyTrips';
// import NewTrip from './NewTrip';
// import NormalLogin from './NormalLogin';
// import Notifications from './Notifications';
// import OTPUserAuthentication from './OTPUserAuthentication';
// import QuizPage from './QuizPage';
// import ResetPassword from './ResetPassword';
// import SearchFragment from './SearchFragment';
// import SettingsPage from './SettingsPage';
// import SignUp2 from './SignUp2';
// import { default as SignUp, default as SignUpPage } from './SignUpPage';
// import TermsAndConditions from './TermsAndConditions';
// import TripChat from './TripChat';
// import TripPlanner from './TripPlanner';
// import UserProfileView from './UserProfileView';
// import ViewMyPastExperiences from './ViewMyPastExperiences';
// import ViewPastExperiences from './ViewPastExperiences';
// import WelcomeFragment from './WelcomeFragment';
// import { ThemeProvider } from './useTheme';

// export const ScreenContext = createContext({
//   screen: 'welcome',
//   setScreen: () => {},
//   isDarkTheme: false,
//   setIsDarkTheme: () => {},
// });

// export default function App() {
//   const [screen, setScreen] = useState('welcome');
//   const [isDarkTheme, setIsDarkTheme] = useState(false);

//     let Fragment;
//   switch (screen) {
//     case 'login':
//       Fragment = NormalLogin;
//       break;
//     case 'home':
//       Fragment = HomeFragment;
//       break;
//     case 'myTrips':
//       Fragment = MyTrips;
//       break;
//     case 'AboutUs':
//       Fragment = AboutUs;
//       break;
//     case 'Faqs':
//       Fragment = Faqs;
//       break;
//     case 'Feedback':
//       Fragment = Feedback;
//       break;
//     case 'HelpPage':
//       Fragment = HelpPage;
//       break;
//     case 'SettingsPage':
//       Fragment = SettingsPage;
//       break;
//     case 'UserProfileView':
//       Fragment = UserProfileView;
//       break;
//     case 'SignUpPage':
//       Fragment = SignUpPage;
//       break;
//     case 'ForgetPassword1':
//       Fragment = ForgetPassword1;
//       break;
//     case 'ForgetPasswordPage':
//       Fragment = ForgetPasswordPage;
//       break;
//     case 'OTPUserAuthentication':
//       Fragment = OTPUserAuthentication;
//       break;
//     case 'ResetPassword':
//       Fragment = ResetPassword;
//       break;
//     case 'QuizPage':
//       Fragment = QuizPage;
//       break;
//     case 'SignUp':
//       Fragment = SignUp;
//       break;
//     case 'SignUp2':
//       Fragment = SignUp2;
//       break;
//     case 'manageAccount':
//       Fragment = ManageAccount;
//       break;
//     case 'addSocialLinks':
//       Fragment = AddSocialLinks;
//       break;
//     case 'editTravelPreferences':
//       Fragment = EditTravelPreferences;
//       break;
//     case 'addPastExperiences':
//       Fragment = AddPastExperiences;
//       break;
//     case 'viewPastExperiences':
//       Fragment = ViewPastExperiences;
//       break;
//     case 'viewMyPastExperiences':
//       Fragment = ViewMyPastExperiences;
//       break;
//     case 'managePrivacy':
//       Fragment = ManagePrivacy;
//       break;
//     case 'plan':
//       Fragment = TripPlanner;
//       break;
//     case 'tripChat':
//       Fragment = TripChat;
//       break;
//     case 'searchFragment':
//       Fragment = SearchFragment;
//       break;
//     case 'mutualMembers':
//       Fragment = MutualMembers;
//       break;
//     case 'chatWindow':
//       Fragment = ChatWindow;
//       break;
//     case 'newTrip':
//       Fragment = NewTrip;
//       break;
//     case 'detailedTrip':
//       Fragment = DetailedTrip;
//       break;
//     case 'editTrip':
//       Fragment = EditTrip;
//       break;
//     case 'chatListFragment':
//       Fragment = ChatListFragment;
//       break;
//     case 'terms':
//       Fragment = TermsAndConditions;
//       break;
//     case 'notifications':
//       Fragment = Notifications;
//       break;
//     default:
//       Fragment = WelcomeFragment;
//   }

  

//   const ctx = useMemo(
//     () => ({ screen, setScreen, isDarkTheme, setIsDarkTheme }),
//     [screen, isDarkTheme]
//   );

//   return (
//     <ScreenContext.Provider value={ctx}>
//       <SafeAreaView style={styles.safeArea}>
//         <Fragment />
//       </SafeAreaView>
//     </ScreenContext.Provider>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1, 
//     backgroundColor: '#fff', // or use dark theme check
//   },
// });











// // App.jsx
// import React, { createContext, useMemo, useState } from 'react';
// import { StyleSheet } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';

// // 🟣 Import all screens
// import AboutUs from './AboutUs';
// import AddPastExperiences from './AddPastExperiences';
// import AddSocialLinks from './AddSocialLinks';
// import ChatListFragment from './ChatListFragment';
// import ChatWindow from './ChatWindow';
// import DetailedTrip from './DetailedTrip';
// import EditTravelPreferences from './EditTravelPreferences';
// import EditTrip from './EditTrip';
// import Faqs from './Faqs';
// import Feedback from './Feedback';
// import ForgetPassword1 from './ForgetPassword1';
// import ForgetPasswordPage from './ForgetPasswordPage';
// import HelpPage from './HelpPage';
// import HomeFragment from './HomeFragment';
// import ManageAccount from './ManageAccount';
// import ManagePrivacy from './ManagePrivacy';
// import MutualMembers from './MutualMembers';
// import MyTrips from './MyTrips';
// import NewTrip from './NewTrip';
// import NormalLogin from './NormalLogin';
// import Notifications from './Notifications';
// import OTPUserAuthentication from './OTPUserAuthentication';
// import QuizPage from './QuizPage';
// import ResetPassword from './ResetPassword';
// import SearchFragment from './SearchFragment';
// import SettingsPage from './SettingsPage';
// import SignUp2 from './SignUp2';
// import SignUpPage from './SignUpPage'; // ✅ simplified
// import TermsAndConditions from './TermsAndConditions';
// import TripChat from './TripChat';
// import TripPlanner from './TripPlanner';
// import UserProfileView from './UserProfileView';
// import ViewMyPastExperiences from './ViewMyPastExperiences';
// import ViewPastExperiences from './ViewPastExperiences';
// import WelcomeFragment from './WelcomeFragment';

// // 🟢 Theme
// import { ThemeProvider, useTheme } from './useTheme';

// export const ScreenContext = createContext({
//   screen: 'welcome',
//   setScreen: () => {},
//   isDarkTheme: false,
//   setIsDarkTheme: () => {},
// });

// function InnerApp() {
//   const [screen, setScreen] = useState('welcome');
//   const [isDarkTheme, setIsDarkTheme] = useState(false);
//   const { theme } = useTheme();

//   let Fragment;
//   switch (screen) {
//     case 'login': Fragment = NormalLogin; break;
//     case 'home': Fragment = HomeFragment; break;
//     case 'myTrips': Fragment = MyTrips; break;
//     case 'AboutUs': Fragment = AboutUs; break;
//     case 'Faqs': Fragment = Faqs; break;
//     case 'Feedback': Fragment = Feedback; break;
//     case 'HelpPage': Fragment = HelpPage; break;
//     case 'SettingsPage': Fragment = SettingsPage; break;
//     case 'UserProfileView': Fragment = UserProfileView; break;
//     case 'SignUpPage': Fragment = SignUpPage; break;
//     case 'ForgetPassword1': Fragment = ForgetPassword1; break;
//     case 'ForgetPasswordPage': Fragment = ForgetPasswordPage; break;
//     case 'OTPUserAuthentication': Fragment = OTPUserAuthentication; break;
//     case 'ResetPassword': Fragment = ResetPassword; break;
//     case 'QuizPage': Fragment = QuizPage; break;
//     case 'SignUp2': Fragment = SignUp2; break;
//     case 'manageAccount': Fragment = ManageAccount; break;
//     case 'addSocialLinks': Fragment = AddSocialLinks; break;
//     case 'editTravelPreferences': Fragment = EditTravelPreferences; break;
//     case 'addPastExperiences': Fragment = AddPastExperiences; break;
//     case 'viewPastExperiences': Fragment = ViewPastExperiences; break;
//     case 'viewMyPastExperiences': Fragment = ViewMyPastExperiences; break;
//     case 'managePrivacy': Fragment = ManagePrivacy; break;
//     case 'plan': Fragment = TripPlanner; break;
//     case 'tripChat': Fragment = TripChat; break;
//     case 'searchFragment': Fragment = SearchFragment; break;
//     case 'mutualMembers': Fragment = MutualMembers; break;
//     case 'chatWindow': Fragment = ChatWindow; break;
//     case 'newTrip': Fragment = NewTrip; break;
//     case 'detailedTrip': Fragment = DetailedTrip; break;
//     case 'editTrip': Fragment = EditTrip; break;
//     case 'chatListFragment': Fragment = ChatListFragment; break;
//     case 'terms': Fragment = TermsAndConditions; break;
//     case 'notifications': Fragment = Notifications; break;
//     default: Fragment = WelcomeFragment;
//   }

//   const ctx = useMemo(
//     () => ({ screen, setScreen, isDarkTheme, setIsDarkTheme }),
//     [screen, isDarkTheme]
//   );

//   return (
//     <ScreenContext.Provider value={ctx}>
//       <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
//         <Fragment />
//       </SafeAreaView>
//     </ScreenContext.Provider>
//   );
// }

// // ✅ App wrapped in ThemeProvider
// export default function App() {
//   return (
//     <ThemeProvider>
//       <InnerApp />
//     </ThemeProvider>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//   },
// });









// components/App.jsx
import React, { createContext, useMemo, useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Screens
import AboutUs from './AboutUs';
import AddPastExperiences from './AddPastExperiences';
import AddSocialLinks from './AddSocialLinks';
import ChatListFragment from './ChatListFragment';
import ChatWindow from './ChatWindow';
import DetailedTrip from './DetailedTrip';
import EditTravelPreferences from './EditTravelPreferences';
import EditTrip from './EditTrip';
import Faqs from './Faqs';
import Feedback from './Feedback';
import ForgetPassword1 from './ForgetPassword1';
import ForgetPasswordPage from './ForgetPasswordPage';
import HelpPage from './HelpPage';
import HomeFragment from './HomeFragment';
import ManageAccount from './ManageAccount';
import ManagePrivacy from './ManagePrivacy';
import MutualMembers from './MutualMembers';
import MyTrips from './MyTrips';
import NewTrip from './NewTrip';
import NormalLogin from './NormalLogin';
import Notifications from './Notifications';
import OTPUserAuthentication from './OTPUserAuthentication';
import QuizPage from './QuizPage';
import ResetPassword from './ResetPassword';
import SearchFragment from './SearchFragment';
import SettingsPage from './SettingsPage';
import SignUp2 from './SignUp2';
import SignUpPage from './SignUpPage';
import TermsAndConditions from './TermsAndConditions';
import TripChat from './TripChat';
import TripPlanner from './TripPlanner';
import UserProfileView from './UserProfileView';
import ViewMyPastExperiences from './ViewMyPastExperiences';
import ViewPastExperiences from './ViewPastExperiences';
import WelcomeFragment from './WelcomeFragment';

// Theme
import { ThemeProvider, useTheme } from './useTheme';

// Context for screen switching
export const ScreenContext = createContext({
  screen: 'welcome',
  setScreen: () => {},
});

function InnerApp() {
  const [screen, setScreen] = useState('welcome');
  const { theme } = useTheme();

  let Fragment;
  switch (screen) {
    case 'login': Fragment = NormalLogin; break;
    case 'home': Fragment = HomeFragment; break;
    case 'myTrips': Fragment = MyTrips; break;
    case 'AboutUs': Fragment = AboutUs; break;
    case 'Faqs': Fragment = Faqs; break;
    case 'Feedback': Fragment = Feedback; break;
    case 'HelpPage': Fragment = HelpPage; break;
    case 'SettingsPage': Fragment = SettingsPage; break;
    case 'UserProfileView': Fragment = UserProfileView; break;
    case 'SignUpPage': Fragment = SignUpPage; break;
    case 'ForgetPassword1': Fragment = ForgetPassword1; break;
    case 'ForgetPasswordPage': Fragment = ForgetPasswordPage; break;
    case 'OTPUserAuthentication': Fragment = OTPUserAuthentication; break;
    case 'ResetPassword': Fragment = ResetPassword; break;
    case 'QuizPage': Fragment = QuizPage; break;
    case 'SignUp2': Fragment = SignUp2; break;
    case 'manageAccount': Fragment = ManageAccount; break;
    case 'addSocialLinks': Fragment = AddSocialLinks; break;
    case 'editTravelPreferences': Fragment = EditTravelPreferences; break;
    case 'addPastExperiences': Fragment = AddPastExperiences; break;
    case 'viewPastExperiences': Fragment = ViewPastExperiences; break;
    case 'viewMyPastExperiences': Fragment = ViewMyPastExperiences; break;
    case 'managePrivacy': Fragment = ManagePrivacy; break;
    case 'plan': Fragment = TripPlanner; break;
    case 'tripChat': Fragment = TripChat; break;
    case 'searchFragment': Fragment = SearchFragment; break;
    case 'mutualMembers': Fragment = MutualMembers; break;
    case 'chatWindow': Fragment = ChatWindow; break;
    case 'newTrip': Fragment = NewTrip; break;
    case 'detailedTrip': Fragment = DetailedTrip; break;
    case 'editTrip': Fragment = EditTrip; break;
    case 'chatListFragment': Fragment = ChatListFragment; break;
    case 'terms': Fragment = TermsAndConditions; break;
    case 'notifications': Fragment = Notifications; break;
    case 'SignUp': Fragment = SignUpPage; break;
    default: Fragment = WelcomeFragment;
  }

  const ctx = useMemo(() => ({ screen, setScreen }), [screen]);

  return (
    <ScreenContext.Provider value={ctx}>
      <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
        <Fragment />
      </SafeAreaView>
    </ScreenContext.Provider>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <InnerApp />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
});
