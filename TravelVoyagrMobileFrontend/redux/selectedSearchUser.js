import { createSlice } from '@reduxjs/toolkit';

const selectedSearchUserSlice = createSlice({
  name: 'selectedSearchUser',
  initialState: null,
  reducers: {
    setSelectedSearchUser: (state, action) => action.payload,
    clearSelectedSearchUser: () => null,
  },
});

export const {
  setSelectedSearchUser,
  clearSelectedSearchUser
} = selectedSearchUserSlice.actions;

export default selectedSearchUserSlice.reducer;
