// app/components/styleSheets/AddPastExperiencesStyles.js
import { Platform, StatusBar, StyleSheet } from 'react-native';

const ACCENT = '#304FFE';
const BG = '#F6F7FB';

export default StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    backgroundColor: BG,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ACCENT,
    paddingHorizontal: 16,
    paddingVertical: 14,
    elevation: 2,
  },
  backButton: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 18,
    marginRight: 12,
  },
  backText: { color: '#fff', fontWeight: '700' },
  title: { color: '#fff', fontSize: 18, fontWeight: '700' },

  /* Form */
  form: { padding: 16 },
  label: { marginTop: 12, marginBottom: 6, fontWeight: '600', color: '#111827' },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    fontSize: 16,
  },

  /* Selected Trip chip */
  chipRow: { flexDirection: 'row', marginTop: 8 },
  chip: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(48,79,254,0.08)',
    borderColor: ACCENT,
    borderWidth: 1,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  chipText: { color: ACCENT, fontWeight: '600' },

  /* Suggestions */
  suggestions: {
    backgroundColor: '#fff',
    borderColor: '#E5E7EB',
    borderWidth: 1,
    borderRadius: 12,
    maxHeight: 220,
    marginTop: 8,
    overflow: 'hidden',
  },
  suggestionItem: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  suggestionText: { color: '#111827', fontWeight: '500' },

  /* Text area */
  textArea: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    height: 120,
    textAlignVertical: 'top',
    marginTop: 8,
    fontSize: 16,
  },

  /* Save */
  saveButton: {
    backgroundColor: ACCENT,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 18,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  saveButtonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
