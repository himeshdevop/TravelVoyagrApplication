// redux/selectedTripSlice.js
import { createSlice } from '@reduxjs/toolkit';

const selectedTripSlice = createSlice({
  name: 'selectedTrip',
  initialState: {
    tripId: null,
  },
  reducers: {
    setTripId: (state, action) => {
      state.tripId = action.payload;
    },
    clearTripId: (state) => {
      state.tripId = null;
    },
  },
});

export const { setTripId, clearTripId } = selectedTripSlice.actions;
export default selectedTripSlice.reducer;
