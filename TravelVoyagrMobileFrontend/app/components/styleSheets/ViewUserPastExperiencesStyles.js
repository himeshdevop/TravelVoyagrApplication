// styleSheets/ViewUserPastExperiencesStyles.js
import { StyleSheet, Platform, StatusBar } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    backgroundColor: '#f5f5f5'
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    elevation: 2
  },
  backPill: {
    backgroundColor: '#000',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 12
  },
  backPillPressed: {
    opacity: 0.7
  },
  backText: {
    color: '#fff',
    fontWeight: 'bold'
  },
  title: {
    fontSize: 18,
    fontWeight: '600'
  },

  list: {
    paddingHorizontal: 16,
    paddingBottom: 16
  },
  emptyText: {
    marginTop: 32,
    textAlign: 'center',
    color: '#666'
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    // shadow for iOS
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    // elevation for Android
    elevation: 1
  },
  tripName: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4
  },
  createdAt: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8
  },
  experienceText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333'
  }
});
