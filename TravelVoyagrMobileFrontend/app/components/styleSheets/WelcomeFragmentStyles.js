import { Platform, StatusBar, StyleSheet } from 'react-native';

export default StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: 'white',
    // Push content below Android status bar
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 20,
    marginTop: 20,
  },

  topLogo: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
    marginBottom: 5,
  },

  topLabel: {
    width: 150,
    height: 30,
    resizeMode: 'contain',
    marginBottom: 30,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },

  // --- Buttons (Unified Look) ---
  buttonCommon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '80%',
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#ccc', // unified with Google buttons
    borderRadius: 25,
    backgroundColor: 'white',
    marginBottom: 20,
  },

  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'black',
  },

  googleIcon: {
    width: 22,
    height: 22,
    marginRight: 10,
    resizeMode: 'contain',
  },

  orSeparator: {
    fontSize: 14,
    color: '#999',
    marginVertical: 10,
  },
});
