import { StyleSheet, Platform, StatusBar } from 'react-native';
export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#ffffff',
  },
  heading: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
    marginTop: 100,
    
  },
  label: {
    fontSize: 16,
    color: '#555',
    marginBottom: 8,
    marginLeft: 10,
    marginRight: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 6,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
    marginLeft: 10,
    marginRight: 10,
  },
  button: {
    backgroundColor: '#000',
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginLeft: 10,
    marginRight: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    marginLeft: 10,
    marginRight: 10,
  },
});
