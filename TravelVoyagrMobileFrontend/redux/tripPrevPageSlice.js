import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  page: 1,  // you can change the default as needed
};

const tripPrevPageSlice = createSlice({
  name: 'tripPrevPage',
  initialState,
  reducers: {
    setPage(state, action) {
      state.page = action.payload;
    },
    resetPage(state) {
      state.page = initialState.page;
    },
  },
});

export const { setPage, resetPage } = tripPrevPageSlice.actions;
export default tripPrevPageSlice.reducer;
