
import React, { useContext } from 'react';
import {
  Image,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  View,
} from 'react-native';
import { ScreenContext } from './App';
import HomeNavBar from './HomeNavBar';
import HomeTaskBar from './HomeTaskBar';
import RecommendedTrips from './RecommendedTrips';
import RecommendedUsers from './RecommendedUsers';
import styles from './styleSheets/HomeFragmentStyles';
import { useTheme } from './useTheme';

export default function HomeFragment() {
  const { setScreen } = useContext(ScreenContext);
  const { theme } = useTheme(); 

  const handleSearchPress = () => {
    console.log('Search pressed');
  };

  return (
    <>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
        translucent={false}
      />

      <SafeAreaView
        style={[styles.safeContainer, { backgroundColor: theme.background }]}
      >
        <View
          style={[
            styles.contentContainer,
            { backgroundColor: theme.background },
          ]}
        >
          <HomeNavBar />
          <RecommendedUsers />
          <RecommendedTrips />
        </View>

        <HomeTaskBar />

        <TouchableOpacity
          style={[
            styles.searchButton,
            { backgroundColor: theme.accent },
          ]}
          onPress={() => setScreen('searchFragment')}
        >
          <Image
            source={require('../icons/searchLogo.png')}
            style={styles.searchIcon}
          />
        </TouchableOpacity>
      </SafeAreaView>
    </>
  );
}
