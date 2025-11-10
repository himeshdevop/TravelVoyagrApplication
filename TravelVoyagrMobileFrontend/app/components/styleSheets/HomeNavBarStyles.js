import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  navContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#f0f0f0',
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginHorizontal: 5,
    marginBottom: 5,
    borderRadius: 15,
    overflow: 'hidden',
  },
  burgerButton: {
    marginRight: 10,
  },
  burgerIcon: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
  },
  navTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginRight: 10,
  },
  logo: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
      sidebarContainer: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    width: 200,
    elevation: 5,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    marginTop: 50,
  },
  sidebarButton: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginVertical: 4,
    backgroundColor: '#f2f2f2', 
    borderRadius: 12,          
  },
  sidebarButtonText: {
    fontSize: 16,
    color: '#000',
    fontWeight: '600',
  },

  notificationButton: {
  position: 'absolute',
  right: 15,
  top: 10,
  padding: 5,
  justifyContent: 'center',
  alignItems: 'center',
},

notificationBell: {
  fontSize: 22,
},




});
