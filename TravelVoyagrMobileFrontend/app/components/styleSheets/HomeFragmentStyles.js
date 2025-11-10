import { StyleSheet, Platform, StatusBar } from 'react-native';

export default StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: 'white',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  contentContainer: {
    flex: 1,
    paddingBottom: 0,    
  },
  searchButton: {
    position: 'absolute',
    bottom: 70,           
    right: 20,
  },
  searchIcon: {
    width: 50,           
    height: 50,
    resizeMode: 'contain',
  },
});
