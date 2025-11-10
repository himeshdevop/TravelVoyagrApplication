import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    justifyContent: 'center',
  },

  inputContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 16,
    marginLeft: 10,
    marginRight: 10,
    width: 300,
    height: 50,
    alignSelf: 'center',
  },

  // inner text input inside the row
  input: {
    flex: 1,
    height: 48,
  },

  button: {
    backgroundColor: '#000',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    width: 180,
    height: 50,
    alignSelf: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // rules box + items
  rulesBox: {
    width: 300,
    alignSelf: 'center',
    backgroundColor: '#f7f7f7',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: -8,
    marginBottom: 12,
  },
  ruleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 3,
  },
  ruleIcon: {
    marginRight: 8,
  },
  ruleText: {
    fontSize: 14,
  },
  ruleTextOk: {
    color: '#16A34A', // green-600
  },
  ruleTextDim: {
    color: '#6B7280', // gray-500
  },
});
