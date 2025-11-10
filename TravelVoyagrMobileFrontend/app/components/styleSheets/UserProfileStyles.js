import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  profileImage: {
    width: 160,
    height: 160,
    borderRadius: 80,
    marginBottom: 20,
  },
  speedometer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginBottom: 20,
  },
  box: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    alignItems: 'flex-start', // allow text/tags to start from left
  },
  infoText: {
    fontSize: 16,
    marginBottom: 5,
  },
  scoreTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  score: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2e86de',
    marginBottom: 10,
  },
  note: {
    fontSize: 14,
    color: '#555',
  },
  linkText: {
    fontSize: 16,
    color: '#1a73e8',
    marginBottom: 10,
  },
  backButton: {
    marginTop: 10,
    marginBottom: 10,
    alignSelf: 'flex-start',
    marginLeft: 8,
    marginRight: 8,
  },
  friendRequestButton: {
    backgroundColor: '#1a73e8',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    alignItems: 'center',
    width: '100%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    gap: 10,
  },
  blockButton: {
    flex: 1,
    backgroundColor: '#d32f2f',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    width: 200,
    height: 50,
  },
  reportButton: {
    flex: 1,
    backgroundColor: '#000',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#4caf50',
    borderRadius: 8,
  },
  downloadButtonText: {
    color: 'white',
    fontSize: 16,
    marginRight: 8,
  },
  downloadIcon: {
    width: 20,
    height: 20,
    tintColor: 'white',
  },

  // Preferences section
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  prefQuestion: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',        // ensures wrapping
    maxWidth: '100%',        // prevents going outside the box
  },
  tagPill: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 16,
    backgroundColor: '#eef3ff',
    borderWidth: 1,
    borderColor: '#cdd9ff',
    marginRight: 8,
    marginBottom: 8,
    maxWidth: '100%',        // tag won't be wider than box
    flexShrink: 1,           // allows tag to shrink if text is too long
  },
  tagText: {
    fontSize: 14,
    color: '#1a4be8',
    fontWeight: '500',
    textAlign: 'center',     // centers multi-line text
    flexWrap: 'wrap',        // ensures text wraps within pill
  },
  reportOverlay: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.5)',
  justifyContent: 'flex-end',   // 👈 push content to the bottom
  alignItems: 'center',
},

reportBox: {
  width: '100%',
  backgroundColor: '#fff',
  borderTopLeftRadius: 16,
  borderTopRightRadius: 16,
  padding: 20,
  alignItems: 'center',
},
reasonButton: {
  backgroundColor: '#1a73e8',
  paddingVertical: 12,
  paddingHorizontal: 20,
  borderRadius: 8,
  marginVertical: 6,
  width: '100%',
  alignItems: 'center',
},
cancelButton: {
  backgroundColor: '#d32f2f',
  paddingVertical: 12,
  paddingHorizontal: 20,
  borderRadius: 8,
  marginTop: 10,
  width: '100%',
  alignItems: 'center',
},

 otherInput: {
    width: '100%',
    minHeight: 100,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    textAlignVertical: 'top',
    marginTop: 8,
    backgroundColor: '#fff',
  },
  charCount: {
    alignSelf: 'flex-end',
    marginTop: 6,
    marginBottom: 8,
    fontSize: 12,
    color: '#666',
  },

  secondaryButton: {
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#2563EB',
  borderRadius: 12,
  paddingVertical: 14,
  paddingHorizontal: 30,
  shadowColor: '#2563EB',
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.25,
  shadowRadius: 4,
  elevation: 5,
  marginVertical: 8,
  width: '80%', // centers nicely inside the box
},

secondaryButtonText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: '600',
  letterSpacing: 0.4,
  textAlign: 'center',
},


});
