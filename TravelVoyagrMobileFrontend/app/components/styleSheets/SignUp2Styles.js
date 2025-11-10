import { StyleSheet, Platform, StatusBar } from 'react-native';

const STATUS_BAR = Platform.OS === 'android' ? (StatusBar.currentHeight || 0) : 0;

const COLORS = {
  bg: '#F8FAFC',
  surface: '#FFFFFF',
  border: '#E5E7EB',
  text: '#0F172A',
  textMuted: '#6B7280',
  black: '#111827',
};

const SHADOW_SM = Platform.select({
  ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 12 },
  android: { elevation: 4 },
});
const SHADOW_MD = Platform.select({
  ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.12, shadowRadius: 20 },
  android: { elevation: 8 },
});

export default StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20 + STATUS_BAR,
    paddingBottom: 24,
    backgroundColor: COLORS.bg,
  },

  heading: {
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
    marginTop: 60,
    marginBottom: 24,
    letterSpacing: 0.3,
  },

  /* solo input (email, otp) */
  input: {
    fontSize: 16,
    color: COLORS.text,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginVertical: 6,
  },

  /* row container for password + eye icon */
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 50,
    marginVertical: 6,
    ...SHADOW_SM,
  },

  /* text input used inside inputContainer (no inner border) */
  inputBare: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
    paddingVertical: 0,
    marginRight: 8,
  },

  button: {
    backgroundColor: COLORS.black,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    alignSelf: 'center',
    width: '65%',
    maxWidth: 360,
    marginTop: 12,
    ...SHADOW_MD,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.3,
  },

  resendButton: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.black,
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
    alignSelf: 'center',
    width: '65%',
    maxWidth: 360,
    marginTop: 12,
  },

  resendButtonText: {
    color: COLORS.black,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  message: {
    textAlign: 'center',
    marginTop: 14,
    fontSize: 14,
    color: COLORS.textMuted,
  },
  criteriaBox: {
  backgroundColor: '#FFFFFF',
  borderWidth: 1,
  borderColor: '#E5E7EB',
  borderRadius: 12,
  paddingVertical: 10,
  paddingHorizontal: 12,
  marginTop: 4,
  marginBottom: 6,
},
criteriaRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginVertical: 4,
},
criteriaIcon: {
  marginRight: 8,
},
criteriaText: {
  fontSize: 14,
  color: '#6B7280',
},
criteriaMet: {
  color: '#0F172A',
  fontWeight: '600',
},

});
