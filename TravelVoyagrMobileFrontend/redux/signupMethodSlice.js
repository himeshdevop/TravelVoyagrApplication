// redux/signupMethodSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  googleSignup: false,
};

const signupMethodSlice = createSlice({
  name: 'signupMethod',
  initialState,
  reducers: {
    setGoogleSignup: (state, action) => {
      state.googleSignup = action.payload;
    },
    toggleGoogleSignup: (state) => {
      state.googleSignup = !state.googleSignup;
    },
  },
});

export const { setGoogleSignup, toggleGoogleSignup } = signupMethodSlice.actions;
export default signupMethodSlice.reducer;
