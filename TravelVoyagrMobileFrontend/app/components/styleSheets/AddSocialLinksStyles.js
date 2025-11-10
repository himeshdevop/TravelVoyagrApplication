// app/components/styleSheets/AddSocialLinksStyles.js
import { Platform, StatusBar, StyleSheet } from 'react-native';

const ACCENT = '#304FFE';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  /* Header / AppBar */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ACCENT,
    paddingHorizontal: 16,
    paddingVertical: 14,
    elevation: 3,
  },
  backButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 18,
    marginRight: 12,
  },
  backText: { color: '#fff', fontWeight: '700' },
  title: { color: '#fff', fontSize: 18, fontWeight: '700' },

  form: {
    padding: 20,
    paddingBottom: 120,
  },

  heading: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 20,
    color: '#1F2937',
  },

  spacer: { height: 30 },

  /* Fields */
  fieldGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 12,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  icon: {
    width: 24,
    height: 24,
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 6,
  },

  /* Save button */
  saveButton: {
    backgroundColor: ACCENT,
    borderRadius: 25,
    paddingVertical: 14,
    paddingHorizontal: 30,
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 30,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  saveButtonPressed: {
    opacity: 0.9,
  },
  saveButtonText: {
    color: '#fff',           // ✅ white text
    fontSize: 16,
    fontWeight: '700',       // ✅ bold
  },
  saveButtonTextPressed: {
    color: '#fff',
  },
});
