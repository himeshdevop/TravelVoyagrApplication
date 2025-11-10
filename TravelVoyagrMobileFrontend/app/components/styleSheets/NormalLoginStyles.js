import { StyleSheet, Platform, StatusBar } from 'react-native';

export default StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: 'white',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    justifyContent: 'flex-start',
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 5,
  },
  logo: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  logoLabel: {
    width: 140,
    height: 28,
    resizeMode: 'contain',
    marginTop: 5,
    marginBottom: 50,
  },
  formContainer: {
    paddingHorizontal: 20,
    marginTop: 0,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
    marginBottom: 15,
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    color: 'black',
    marginBottom: 6,
    marginLeft: 10,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 25,
    paddingHorizontal: 15,
    backgroundColor: 'white',
  },
  textInput: {
    flex: 1,
    height: 40,
    fontSize: 16,
  },
  icon: {
    width: 20,
    height: 20,
    marginLeft: 10,
    resizeMode: 'contain',
  },
  forgotContainer: {
    alignSelf: 'center',
    marginTop: 5,
  },
  forgotText: {
    fontSize: 14,
    color: '#000',
  },
  forgotArrow: {
    fontSize: 16,
  },
  buttonWrapper: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 30,    // ↑ increased from 20 to 30 to push button down
    paddingBottom: 20,
  },
  loginButton: {
    width: '60%',
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 25,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: 'white',
  },
  loginButtonText: {
    fontSize: 16,
    color: 'black',
  },
});
