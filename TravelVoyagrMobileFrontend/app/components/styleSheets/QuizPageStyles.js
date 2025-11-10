// /app/components/styleSheets/QuizPageStyles.js
import { StyleSheet, Platform, StatusBar } from 'react-native';

export default StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 40,
    backgroundColor: '#f9f9f9',
    // avoid status bar overlap on Android
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  box: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderColor: 'black',
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
  },
  question: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  sliderLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sliderRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  sliderButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#007bff',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 4,
  },
  selectedButton: {
    backgroundColor: '#007bff',
  },
  sliderButtonText: {
    fontSize: 14,
    color: '#007bff',
  },
  selectedText: {
    color: '#fff',
    fontWeight: '600',
  },
  sliderLabel: {
    fontSize: 12,
    color: '#333',
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginVertical: 10,
  },
  nextButton: {
    backgroundColor: '#007bff',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  nextButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
