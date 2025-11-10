import { StyleSheet, Platform, StatusBar } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    paddingHorizontal: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 16,
    textAlign: 'center',
    
  },
  scrollArea: {
    flex: 1,
  },
  box: {
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
    backgroundColor: '#f9f9f9',
    marginLeft: 8,
    marginRight: 8,
  },
  question: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
    marginRight: 8,
  },
  answer: {
    fontSize: 15,
    marginTop: 8,
    lineHeight: 22,
    marginLeft: 8,
    marginRight: 8,
  },
  backButton: {
    marginTop: 10,
    marginBottom: 10,
    alignSelf: 'flex-start',
    marginLeft: 8,
  },
  headerImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginLeft: 8,
  },
  userManualTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 8,
    color: '#333',
    marginLeft: 8,
  },
});
