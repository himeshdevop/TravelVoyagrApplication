import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    backgroundColor: 'white',
    paddingVertical: 10,
  },
  userContainer: {
    alignItems: 'center',
    marginHorizontal: 10,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  userName: {
    marginTop: 5,
    fontSize: 14,
    color: 'black',
    fontWeight: 'bold',  // <-- Added bold text
  },
});
