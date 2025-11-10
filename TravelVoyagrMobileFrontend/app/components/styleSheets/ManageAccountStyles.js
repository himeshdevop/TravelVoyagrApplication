// app/components/styleSheets/ManageAccountStyles.js
import { Platform, StatusBar, StyleSheet } from 'react-native';

const ACCENT = '#304FFE';
const BG = '#F3F5F9';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  /* Header */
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
  backPillPressed: { opacity: 0.8 },
  backText: { color: '#fff', fontWeight: '600' },
  appTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
    marginRight: 36, // visual centering
  },

  content: { padding: 16, paddingBottom: 60 },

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
  cardHint: { fontSize: 12, color: '#6B7280', marginTop: 8 },

  /* Avatar */
  avatarWrap: {
    height: 120,
    width: 120,
    borderRadius: 60,
    backgroundColor: '#EEF2FF',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: ACCENT,
  },
  avatarWrapPressed: { opacity: 0.9 },
  avatar: { height: '100%', width: '100%' },
  avatarPlaceholder: { color: '#6B7280', fontSize: 12 },

  /* Fields */
  fieldGroup: { marginBottom: 14 },
  label: { fontSize: 13, color: '#4B5563', marginBottom: 6 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  /* Buttons */
  primaryBtn: {
    backgroundColor: ACCENT,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 6,
  },
  primaryBtnPressed: { opacity: 0.9 },
  primaryBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  sectionHeader: { marginTop: 8, marginBottom: 6, color: '#6B7280', fontWeight: '700', paddingHorizontal: 2 },

  navBtn: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  navBtnPressed: { backgroundColor: '#F8FAFC' },
  navBtnText: { fontSize: 15, fontWeight: '600', color: '#111827' },


dangerBtn: { marginTop: 12, paddingVertical: 10, alignItems: 'center', borderRadius: 10, backgroundColor: '#e53935' },
dangerBtnPressed: { opacity: 0.85 },
dangerBtnText: { color: '#fff', fontWeight: '600' },
});
