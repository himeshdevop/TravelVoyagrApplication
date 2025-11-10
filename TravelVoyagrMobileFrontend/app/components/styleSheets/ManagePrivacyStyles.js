// app/components/styleSheets/ManagePrivacyStyles.js
import { Platform, StatusBar, StyleSheet } from 'react-native';

const ACCENT = '#304FFE';
const BG = '#F3F5F9';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  /* App Bar */
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ACCENT,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backPill: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  backPillPressed: { opacity: 0.85 },
  backText: { color: '#fff', fontWeight: '700' },
  appTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#fff',
    flex: 1,
    textAlign: 'center',
    marginRight: 36,
  },

  /* Content */
  content: { padding: 16, paddingBottom: 36 },

  /* Cards */
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12, color: '#1F2D3D' },

  /* Rows */
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  label: { flex: 1, fontSize: 16, fontWeight: '500', color: '#374151' },
  subLabel: { fontSize: 13, color: '#6B7280', marginBottom: 8 },

  /* Picker */
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    overflow: 'hidden',
  },
  picker: { height: 40, width: '100%' },

  /* Primary Button */
  primaryBtn: {
    backgroundColor: ACCENT,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  primaryBtnPressed: { opacity: 0.9 },
  primaryBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
