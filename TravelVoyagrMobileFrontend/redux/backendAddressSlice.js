// redux/backendAddressSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  
  baseUrl: 'http://192.168.1.4:3000',
};

const backendAddressSlice = createSlice({
  name: 'backendAddress',
  initialState,
  reducers: {
    setBaseUrl(state, action) {
      state.baseUrl = action.payload;
    },
    resetBaseUrl(state) {
      state.baseUrl = initialState.baseUrl;
    },
  },
});

export const { setBaseUrl, resetBaseUrl } = backendAddressSlice.actions;
export const selectBackendBaseUrl = (state) => state.backendAddress.baseUrl;

export default backendAddressSlice.reducer;
