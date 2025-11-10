// app/components/styleSheets/TripChatStyles.js
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#f9f9f9',
  },
  backButton: { padding: 6 },

  chatContainer: {
    flex: 1,
    paddingHorizontal: 8,
    backgroundColor: '#fdfdfd',
  },

  // Message rows
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginVertical: 6,
  },
  rowLeft: { justifyContent: 'flex-start' },
  rowRight: { justifyContent: 'flex-end' },

  profileImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 6,
  },

  // Bubble design
  bubble: {
    maxWidth: '80%',
    padding: 10,
    borderRadius: 12,
    overflow: 'hidden',
  },
  myBubble: { backgroundColor: '#DCF8C6' },   // WhatsApp-like green
  theirBubble: { backgroundColor: '#ECECEC' }, // Gray for others

  username: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
    color: '#333',
  },
  bubbleTxt: {
    fontSize: 16,
    lineHeight: 20,
    color: '#222',
  },

  bubbleTailLeft: {
  position: 'absolute',
  left: -6,
  bottom: 0,
  width: 0,
  height: 0,
  borderTopWidth: 10,
  borderTopColor: 'transparent',
  borderRightWidth: 10,
  borderRightColor: '#ECECEC', // same as theirBubble background
  borderBottomWidth: 10,
  borderBottomColor: 'transparent',
},

bubbleTailRight: {
  position: 'absolute',
  right: -6,
  bottom: 0,
  width: 0,
  height: 0,
  borderTopWidth: 10,
  borderTopColor: 'transparent',
  borderLeftWidth: 10,
  borderLeftColor: '#DCF8C6', // same as myBubble background
  borderBottomWidth: 10,
  borderBottomColor: 'transparent',
},

  // Responsive media
  mediaPreview: {
    width: '100%',
    maxWidth: 220,
    aspectRatio: 4 / 3,
    borderRadius: 8,
    marginVertical: 6,
    backgroundColor: '#eee',
  },
  mediaLink: {
    color: '#007AFF',
    textDecorationLine: 'underline',
    marginVertical: 6,
    fontSize: 14,
  },
  mediaName: {
    fontSize: 13,
    color: '#444',
    marginTop: 4,
    textAlign: 'center',
  },
  pdfContainer: {
    alignItems: 'center',
    marginVertical: 6,
  },

  // Timestamp + ticks
  timestamp: {
    fontSize: 11,
    color: '#999',
    textAlign: 'right',
  },

  // Input row
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fafafa',
  },
  attachBtn: { paddingHorizontal: 6 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 15,
    backgroundColor: '#fff',
    marginHorizontal: 8,
  },
  sendBtn: {
    backgroundColor: '#007AFF',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    minWidth: 60,
    alignItems: 'center',
  },
  sendTxt: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },

  dateDivider: {
  alignItems: 'center',
  marginVertical: 10,
},
dateDividerText: {
  backgroundColor: '#e5e5e5',
  color: '#444',
  fontSize: 12,
  paddingHorizontal: 10,
  paddingVertical: 4,
  borderRadius: 12,
  overflow: 'hidden',
},

myBubbleTail: {
  borderBottomRightRadius: 0,  
},
theirBubbleTail: {
  borderBottomLeftRadius: 0,   
},


});
