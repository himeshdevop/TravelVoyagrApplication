// styleSheets/SearchFragmentStyles.js
import { StyleSheet, Platform, StatusBar } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  /* HEADER */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  backBtn: {
    padding: 8,
    backgroundColor: '#000',
    borderRadius: 18,
    marginRight: 12,
  },
  backBtnPressed: { backgroundColor: '#333' },
  backTxt: { color: '#fff', fontSize: 18, fontWeight: '600' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#333' },

  /* SEARCH ROW */
  searchRow: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingHorizontal: 16,
    height: 40,
  },
  searchBtn: {
    marginLeft: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#000',
  },
  searchBtnPressed: { backgroundColor: '#000' },
  searchBtnTxt: { color: '#000', fontWeight: '600' },

  /* TABS */
  tabsRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    backgroundColor: '#e6e6e6',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 12,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
  },
  tabBtnActive: { backgroundColor: '#fff' },
  tabTxt: { color: '#555', fontSize: 15 },
  tabTxtActive: { color: '#000', fontWeight: '600' },

  /* RESULTS CONTAINER */
  results: {
    paddingHorizontal: 16,
    paddingBottom: 120, // space for bottom nav
  },

  /* USER CARD */
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  userInfo: {
    marginLeft: 12,
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  userFullName: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },

  /* MORE BUTTON */
  moreBtn: {
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginHorizontal: 16,
    marginBottom: 16,
  },
  moreTxt: {
    color: '#007AFF',
    fontWeight: '600',
  },
});
