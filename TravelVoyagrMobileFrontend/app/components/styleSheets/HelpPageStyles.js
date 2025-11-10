import { StyleSheet, Platform, StatusBar } from 'react-native';
export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: 'white',
  },
  content: {
    marginTop: 10,
    marginLeft: 8,
    marginRight: 8,
  },
  backButton: {
    marginBottom: 10,
    alignSelf: 'flex-start',
    marginLeft: 8,
    marginRight: 8,
  },
  backText: {
    color: '#007BFF',
    fontSize: 16,
    marginLeft: 8,
    marginRight: 8,
  },
 
 heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 30,
    textAlign: 'center',
    color: '#222',
  },
  box: {
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
    marginLeft: 8,
    marginRight: 8,
  },
  question: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 5,
    marginLeft: 8,
    marginRight: 8,
  },
  answer: {
    fontSize: 14,
    color: '#333',
    marginLeft: 8,
    marginRight: 8,
  },
  note: {
    marginTop: 20,
    fontStyle: 'italic',
    color: '#555',
    marginLeft: 8,
    marginRight: 8,
  },
});
