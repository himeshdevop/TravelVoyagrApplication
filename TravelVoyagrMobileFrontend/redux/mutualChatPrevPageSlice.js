import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  page: 1,  // default page number
};

const mutualChatPrevPageSlice = createSlice({
  name: 'mutualChatPrevPage',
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

export const { setPage, resetPage } = mutualChatPrevPageSlice.actions;
export default mutualChatPrevPageSlice.reducer;
