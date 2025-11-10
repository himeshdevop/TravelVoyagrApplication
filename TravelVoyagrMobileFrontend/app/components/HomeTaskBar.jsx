import React, { useContext } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { ScreenContext } from './App';
import styles from './styleSheets/HomeTaskBarStyles';
import { useTheme } from './useTheme';

export default function HomeTaskBar() {
  const { setScreen } = useContext(ScreenContext);
  const { theme } = useTheme();

  const iconWrapperStyle = theme.isDark
    ? {
        backgroundColor: '#fff',
        borderRadius: 50,
        padding: 6,
      }
    : {};

  return (
    <View
      style={[
        styles.taskBarContainer,
        {
          backgroundColor: theme.isDark ? '#000' : theme.card,
          borderTopColor: theme.isDark ? '#fff' : theme.border,
          borderTopWidth: 1,
        },
      ]}
    >
      {/* Mutual Members */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => setScreen('mutualMembers')}
      >
        <View style={iconWrapperStyle}>
          <Image
            source={require('../icons/usersLogo.png')}
            style={styles.icon}
          />
        </View>
      </TouchableOpacity>

      {/* Chat List */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => setScreen('chatListFragment')}
      >
        <View style={iconWrapperStyle}>
          <Image
            source={require('../icons/chatLogo.png')}
            style={styles.icon}
          />
        </View>
      </TouchableOpacity>

      {/* New Trip */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => setScreen('newTrip')}
      >
        <View style={iconWrapperStyle}>
          <Image
            source={require('../icons/newTripLogo.png')}
            style={styles.icon}
          />
        </View>
      </TouchableOpacity>

      {/* My Trips */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => setScreen('myTrips')}
      >
        <View style={iconWrapperStyle}>
          <Image
            source={require('../icons/myTripsLogo.png')}
            style={styles.icon}
          />
        </View>
      </TouchableOpacity>

      {/* Manage Account */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => setScreen('manageAccount')}
      >
        <View style={iconWrapperStyle}>
          <Image
            source={require('../icons/userAvatar.png')}
            style={styles.icon}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
}
