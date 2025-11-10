// redux/selectedTripChatSlice.js
import { createSlice } from '@reduxjs/toolkit';

const selectedTripChatSlice = createSlice({
  name: 'selectedTripChat',
  initialState: {
    tripID: null,
    userID: null,
  },
  reducers: {
    setTripID(state, action) {
      state.tripID = action.payload;
    },
    clearTripID(state) {
      state.tripID = null;
    },
    setUserID(state, action) {
      state.userID = action.payload;
    },
    clearUserID(state) {
      state.userID = null;
    },
  },
});

export const {
  setTripID,
  clearTripID,
  setUserID,
  clearUserID
} = selectedTripChatSlice.actions;

export default selectedTripChatSlice.reducer;
