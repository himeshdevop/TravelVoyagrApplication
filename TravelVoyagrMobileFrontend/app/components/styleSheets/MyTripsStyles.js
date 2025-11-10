// styleSheets/MyTripsStyles.js
import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const BAR_HEIGHT = 60;

export default StyleSheet.create({
  // full-screen white background
  safeContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },

  // top header
  headerContainer: {
    height: 60,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  // trip list container: ensure its background is white
  listContainer: {
    flexGrow: 1,
    backgroundColor: '#fff',
    padding: 10,
    paddingBottom: BAR_HEIGHT + 20,
  },

  tripContainer: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 10,
    marginBottom: 15,
    elevation: 2,            // Android shadow
    shadowColor: '#000',     // iOS shadow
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

  // bottom task bar with more curved top corners
  taskBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: BAR_HEIGHT,
    backgroundColor: '#f0f0f0',
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // just the Home icon
  homeIcon: {
    width: 36,
    height: 36,
    resizeMode: 'contain',
  },
});
