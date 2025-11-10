// /app/components/styleSheets/ChatWindowStyles.js
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FBFC',
    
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

  // 🔹 Top bar
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderColor: '#e0e6ed',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
  },
  backButton: { padding: 8 },

  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginLeft: 10,
  },
  headerAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    marginRight: 12,
    backgroundColor: '#eaf6ff',
    borderWidth: 2,
    borderColor: '#4cc9f0',
  },
  headerText: { flexDirection: 'column' },
  recipientUsername: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1d3557',
  },
  recipientFullName: {
    fontSize: 13,
    color: '#5c677d',
  },
  callButton: { padding: 8 },

  // 🔹 Message rows
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginVertical: 6,
  },
  rowLeft: { justifyContent: 'flex-start' },
  rowRight: { justifyContent: 'flex-end' },

  bubble: {
    maxWidth: '78%',
    padding: 12,
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
  myBubble: {
    backgroundColor: '#DCF8C6',
    borderBottomRightRadius: 6,
  },
  theirBubble: {
    backgroundColor: '#ffffff',
    borderBottomLeftRadius: 6,
    borderWidth: 1,
    borderColor: '#e0e6ed',
  },
  bubbleTxt: {
    fontSize: 15,
    lineHeight: 20,
    color: '#222',
  },

  // 🔹 Media preview
  mediaPreview: {
    width: '100%',
    maxWidth: 220,
    aspectRatio: 4 / 3,
    borderRadius: 12,
    marginVertical: 6,
    backgroundColor: '#f1f8fb',
    borderWidth: 1,
    borderColor: '#d0e6f6',
  },
  mediaLink: {
    color: '#007AFF',
    textDecorationLine: 'underline',
    marginVertical: 6,
    fontSize: 14,
    fontWeight: '500',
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

  // 🔹 Timestamp
  timestamp: {
    fontSize: 11,
    color: '#888',
    textAlign: 'right',
    marginTop: 4,
  },

  // 🔹 Input row
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#ffffff',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: -2 },
    shadowRadius: 3,
    borderTopWidth: 1,
    borderColor: '#e0e6ed',
  },
  attachBtn: { paddingHorizontal: 8 },
  input: {
    flex: 1,
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 9,
    fontSize: 15,
    backgroundColor: '#f5f9fc',
    marginHorizontal: 8,
    color: '#222',
    borderWidth: 1,
    borderColor: '#d0e6f6',
  },
  sendBtn: {
    backgroundColor: '#007AFF',
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: 9,
    minWidth: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendTxt: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});
