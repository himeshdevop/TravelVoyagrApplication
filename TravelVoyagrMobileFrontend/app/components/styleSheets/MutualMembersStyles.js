// components/styleSheets/MutualMembersStyles.js
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  // Header: back button + avatar + username
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#e6e6e6',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  headerMeBlock: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerUsername: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
    marginLeft: 10,
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  backButton: {
    padding: 10,
    marginRight: 8,
    marginLeft: -6,
  },

  // Sub header: count + toggle
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#e6e6e6',
  },
  countText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  toggleBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#f0f6ff',
  },
  toggleTxt: {
    color: '#007AFF',
    fontWeight: '600',
    fontSize: 14,
  },

  // Search bar
  searchRow: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#e6e6e6',
  },
  searchInput: {
    backgroundColor: '#f0f0f0',
    borderRadius: 18,
    paddingHorizontal: 14,
    height: 38,
    fontSize: 14,
    color: '#333',
  },

  // List of users
  list: {
    flex: 1,
    backgroundColor: '#fff',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: '#f0f0f0',
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: '#fafafa',
  },

  userInfo: {
    flex: 1,
    marginLeft: 4,
  },
  itemTxt: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111',
  },
  itemSubTxt: {
    fontSize: 13,
    color: '#777',
    marginTop: 2,
  },

  // Buttons
  acceptBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: '#007AFF',
    borderRadius: 18,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
  acceptTxt: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },

  messageBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: '#28A745',
    borderRadius: 18,
    marginRight: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
  messageTxt: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },

  menuBtn: {
    paddingHorizontal: 8,
    paddingVertical: 6,
  },

  // Dropdown menu
  dropdown: {
    position: 'absolute',
    top: 44,
    right: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
    minWidth: 120,
  },
  dropdownItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  dropdownText: {
    fontSize: 15,
    color: '#333',
  },

  // Empty state
  noResults: {
    padding: 28,
    alignItems: 'center',
  },
  noResultsText: {
    color: '#777',
    fontSize: 14,
    fontStyle: 'italic',
  },
});
