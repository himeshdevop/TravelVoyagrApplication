import { Platform, StatusBar, StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eff6ff',
    paddingTop: Platform.OS === 'android' ?  StatusBar.currentHeight : 0
  },

  // ─── Header ─────────────────────────────────────
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2563eb',
    paddingHorizontal: 16,
    paddingVertical: 12
  },
  backButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 12
  },
  backButtonPressed: { opacity: 0.7 },
  backText: {
    color: '#fff',
    fontWeight: '600'
  },
  headerTitle: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center'
  },

  // ─── Question Card ─────────────────────────────
  card: {
    flex: 1,
    margin: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    // hide anything that scrolls outside the border:
    overflow: 'hidden',
    // shadows…
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 6, shadowOffset: { width: 0, height: 3 },
    elevation: 3
  },

  // scroll‐container inside the card:
  cardContent: {
    padding: 20
  },
  questionText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
    color: '#1e3a8a'
  },
  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap'
  },
  optionButton: {
    backgroundColor: '#f472b6',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 16,
    margin: 6,

    maxWidth: '100%',
    flexShrink: 1,
  },
  optionButtonSelected: {
    backgroundColor: '#db2777'
  },
  optionText: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
    flexWrap: 'wrap',
    flexShrink: 1,
  },
  optionTextSelected: {
    fontWeight: '600'
  },

  // ─── Footer ─────────────────────────────────────
  footer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    alignItems: 'flex-end'
  },
  nextButton: {
    backgroundColor: '#f472b6',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 24
  },
  nextButtonPressed: { opacity: 0.8 },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600'
  },

  loading: {
    flex: 1,
    textAlign: 'center',
    marginTop: 50,
    color: '#555'
  }
});