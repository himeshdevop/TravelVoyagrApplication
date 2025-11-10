import { Dimensions, Platform, StyleSheet } from 'react-native';
const { width } = Dimensions.get('window');

// Updated stylesheet to be compatible with app/components/NewTrip.jsx
// - Kept original visual choices (card/header look) but added/aliased
//   all style keys that the JSX expects so no runtime errors occur.
// - Names added: form, backButton, backText, heading, inputGroup,
//   subLabel, dropdownContainer, label, textInput, descriptionInput,
//   locationRow, pickButton, pickButtonText, stopsContainer,
//   addStopButton, addStopText, imagePickerContainer, imagesRow,
//   imagePreview, addImageButton, buttonWrapper, postButton,
//   postButtonText, plus kept original names for backward compatibility.

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB', // softer neutral background
  },

  fieldContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  fieldLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  fieldValue: {
    fontSize: 15,
    color: '#111827',
  },

  // Header (original)
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === 'ios' ? 18 : 14,
    backgroundColor: '#fff',
    borderBottomWidth: 0,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
    // borderBottomLeftRadius: 12,
    // borderBottomRightRadius: 12,

    borderRadius: 12,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    color: '#2D3748',
  },

  // Scroll content (alias for JSX `form`)
  scroll: {
    padding: 16,
    paddingBottom: 40,
  },
  // JSX expects `form` for ScrollView contentContainerStyle
  form: {
    padding: 16,
    paddingBottom: 40,
  },

  // Floating card field container (kept original)
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
    marginRight: 8,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  cardFlex: {
    flex: 1,
    marginRight: 8,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },

  // Field title (cardTitle -> label / subLabel aliases)
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },

  // --- Styles explicitly required by NewTrip.jsx ---

  // Generic wrapper for input groups
  inputGroup: {
    marginBottom: 14,
  },

  // Labels
  label: {
    fontSize: 14,
    marginBottom: 8,
    color: '#111827',
    fontWeight: '600',
  },
  subLabel: {
    fontSize: 13,
    marginBottom: 6,
    color: '#374151',
  },

  // Text input (alias of `input` with improved defaults)
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 12 : 10,
    fontSize: 15,
    color: '#111827',
    backgroundColor: '#F9FAFB',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 1,
  },
  // The JSX expects `textInput`
  textInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'web' ? 8 : 10,
    fontSize: 15,
    minHeight: 44,
    color: '#111827',
  },

  // Description / multiline input
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  // JSX expects `descriptionInput`
  descriptionInput: {
    minHeight: 120,
    textAlignVertical: 'top',
    paddingTop: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 12,
  },

  // Word count helper (kept name same as JSX)
  wordCount: {
    alignSelf: 'flex-end',
    marginTop: 6,
    fontSize: 12,
    color: '#6B7280',
  },

  // Picker wrapper (alias for JSX `dropdownContainer`)
  pickerWrapper: {
    position: 'relative',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 0,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 1,
    overflow: 'hidden',
  },
  pickerIcon: {
    position: 'absolute',
    right: 20,
    top: '40%',
    marginTop: -8,
    fontSize: 16,
    color: '#6B7280',
  },
  // JSX expects `dropdownContainer` name
  dropdownContainer: {
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },

  // Location row used for start/destination/stop inputs
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pickButton: {
    marginLeft: 8,
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickButtonText: {
    fontSize: 18,
  },

  // Stops section
  stopsContainer: {
    marginBottom: 12,
  },
  addStopButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#EEF2FF',
  },
  addStopText: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '600',
  },

  // Images
  imagePickerContainer: {
    marginTop: 8,
    marginBottom: 18,
  },
  imagesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  imagePreview: {
    width: 90,
    height: 90,
    borderRadius: 8,
    resizeMode: 'cover',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  addImageButton: {
    width: 90,
    height: 90,
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Post button area
  buttonWrapper: {
    marginTop: 10,
    marginBottom: 40,
  },
  postButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  postButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },

  // Legacy / submit aliases (kept for compatibility)
  submitButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
    shadowColor: '#2563EB',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 4,
  },
  submitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

  // Back button / heading used by JSX but not present previously
  backButton: {
    marginBottom: 12,
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
  },
  backText: {
    fontSize: 16,
    color: '#333',
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 18,
    color: '#0F172A',
  },
  compactInput: {
    minHeight: 44,
    paddingVertical: Platform.OS === 'ios' ? 8 : 10,
    paddingHorizontal: 12,
  },

  // Used for the 3 cells (Year/Month/Day)
  datePickerCell: {
    flex: 1,
    minHeight: 44,
    height: 44,
    justifyContent: 'center',
  },
  picker: {
    height: 56,                // force compact height
  },
  pickerItem: {
    fontSize: 14,              // iOS-only: reduces wheel/dropdown text size
  },

  dropdownCompact: {
    minHeight: 44,
    height: 44,
    paddingVertical: 0,
    justifyContent: 'center',
  },

  descriptionCompact: {
    minHeight: 90,             // smaller description box
    height: 90,
    paddingTop: 8,
    paddingBottom: 8,
  },
  pickerInvisible: {
    position: 'absolute',
    left: 0, right: 0, top: 0, bottom: 0,
    opacity: 0.01,           // low but not 0 to avoid some iOS quirks
    zIndex: 2,               // on top of the label (even though transparent)
  },

  pickerLabel: {
    position: 'absolute',
    left: 12, right: 12, top: 0, bottom: 0,
    textAlignVertical: 'center',
    lineHeight: 44,          // match your compact cell height
    fontSize: 14,
    color: '#111827',
    zIndex: 1,               // below the (transparent) picker
  },

  datePickerCell: {
    minHeight: 44,           // keep a decent tap target
    justifyContent: 'center'
  }
});
