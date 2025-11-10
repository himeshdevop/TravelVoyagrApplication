import { Platform, StatusBar, StyleSheet } from 'react-native';

const ACCENT = '#304FFE';
const BG = '#F6F7FB';

export default StyleSheet.create({
  __const: { ACCENT }, // so component can read it for StatusBar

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
    backgroundColor: 'rgba(255,255,255,0.25)', // lighter pill, like ManagePrivacy
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 12,
  },
  backText: {
    color: '#fff',
    fontWeight: '600',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginRight: 36, // to visually center title against back button
  },

  /* List + Cards */
  list: { padding: 16, paddingBottom: 24 },

  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderLeftWidth: 4,
    borderLeftColor: ACCENT,

    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  tripName: {
    fontWeight: '800',
    fontSize: 16,
    color: '#111827',
    marginBottom: 6,
  },
  datePill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  datePillText: {
    color: ACCENT,
    fontSize: 12,
    fontWeight: '700',
  },
  experienceText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#374151',
  },

  emptyText: {
    textAlign: 'center',
    color: '#6B7280',
    marginTop: 24,
    fontWeight: '600',
  },
});
