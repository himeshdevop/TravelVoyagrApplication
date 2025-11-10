import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  listContainer: {
    padding: 10,
  },
  tripContainer: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 10,
    marginBottom: 15,
    elevation: 2, // Optional shadow for Android
    shadowColor: '#000', // Optional shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  participantContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarIcon: {
    width: 16,
    height: 16,
    marginRight: 5,
    resizeMode: 'contain',
  },
  participantText: {
    fontSize: 14,
  },
  tripImage: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    marginTop: 10,
    marginBottom: 10,
  },
  descriptionText: {
    fontSize: 14,
    color: 'black',
  },
});
