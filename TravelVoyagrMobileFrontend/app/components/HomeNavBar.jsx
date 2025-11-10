import React, { useContext, useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ScreenContext } from './App';
import styles from './styleSheets/HomeNavBarStyles';
import { useTheme } from './useTheme';

export default function HomeNavBar() {
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);
  const { setScreen } = useContext(ScreenContext);
  const { theme } = useTheme();

  const toggleSidebar = () => setIsSidebarVisible((v) => !v);

  const menuItems = [
    { label: 'Settings', screen: 'SettingsPage' },
    { label: 'FAQs', screen: 'Faqs' },
    { label: 'Help', screen: 'HelpPage' },
    { label: 'About Us', screen: 'AboutUs' },
    { label: 'Feedback Forum', screen: 'Feedback' },
  ];

  const onSelect = (screenKey) => {
    setScreen(screenKey);
    setIsSidebarVisible(false);
  };

  return (
    <View
      style={[
        styles.navContainer,
        {
          backgroundColor: theme.isDark ? '#000' : '#f0f0f0',
          borderColor: theme.isDark ? '#fff' : 'transparent',
          borderWidth: theme.isDark ? 1 : 0,
        },
      ]}
    >
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.isDark ? '#000' : '#f0f0f0'}
      />

      {/* Left: Burger Menu */}
      <TouchableOpacity style={styles.burgerButton} onPress={toggleSidebar}>
        <Image
          source={require('../icons/burger.png')}
          style={styles.burgerIcon}
        />
      </TouchableOpacity>

      {/* Center: Title */}
      <Text
        style={[
          styles.navTitle,
          { color: theme.isDark ? '#fff' : '#000' },
        ]}
      >
        Travelvoyagr
      </Text>

      {/* Right: Notification Bell */}
      <TouchableOpacity
        style={styles.notificationButton}
        onPress={() => setScreen('notifications')}
      >
        <Text
          style={{
            fontSize: 22,
            color: theme.isDark ? '#fff' : theme.accent,
          }}
        >
          🔔
        </Text>
      </TouchableOpacity>

      {/* App Logo */}
      <Image
        source={require('../icons/travelvoyagr.png')}
        style={styles.logo}
      />

      {/* Sidebar Modal */}
      <Modal
        transparent
        visible={isSidebarVisible}
        animationType="fade"
        onRequestClose={toggleSidebar}
      >
        <Pressable style={styles.modalOverlay} onPress={toggleSidebar}>
          <View
            style={[
              styles.sidebarContainer,
              {
                backgroundColor: theme.isDark ? '#000' : '#fff',
                borderColor: theme.isDark ? '#fff' : '#ccc',
                borderWidth: theme.isDark ? 1 : 0,
              },
            ]}
          >
            {menuItems.map(({ label, screen }, idx) => (
              <TouchableOpacity
                key={idx}
                style={[
                  styles.sidebarButton,
                  {
                    backgroundColor: theme.isDark ? '#111' : '#f2f2f2',
                    borderColor: theme.isDark ? '#fff' : '#e0e0e0',
                    borderWidth: theme.isDark ? 1 : 0,
                  },
                ]}
                onPress={() => onSelect(screen)}
              >
                <Text
                  style={[
                    styles.sidebarButtonText,
                    { color: theme.isDark ? '#fff' : '#000' },
                  ]}
                >
                  {label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}
