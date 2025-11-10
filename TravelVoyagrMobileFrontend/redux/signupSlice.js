import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Step-1 fields
  firstName: '',
  lastName:  '',
  address:   '',
  gender:    '',
  contact:   '',
  birthDate: {
    day:   null,
    month: null,
    year:  null,
  },
  // Newly added fields from SignUpPage
  username:       '',
  nicNumber:      '',
  profilePicture: null,      // ← now holds the file object
  email:          '',        //← if you want to persist it too
};

const signUpSlice = createSlice({
  name: 'signUp',
  initialState,
  reducers: {
    saveSignUp: (state, action) => {
      const {
        firstName,
        lastName,
        address,
        gender,
        contact,
        birthDate,
        username,
        nicNumber,
        profilePicture,
        email,
      } = action.payload;

      state.firstName      = firstName;
      state.lastName       = lastName;
      state.address        = address;
      state.gender         = gender;
      state.contact        = contact;
      state.birthDate      = birthDate;
      state.username       = username;
      state.nicNumber      = nicNumber;
      state.profilePicture = profilePicture;
      state.email          = email;
    },
    setEmail: (state, action) => {
      state.email = action.payload;
    },
     setFirstName: (state, action) => {
      state.firstName = action.payload;
    },
    setLastName: (state, action) => {
      state.lastName = action.payload;
    }
  },
});

export const { saveSignUp, setEmail, setFirstName, setLastName } = signUpSlice.actions;
export default signUpSlice.reducer;
