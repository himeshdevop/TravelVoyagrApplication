// redux/selectedChatSlice.js
import { createSlice } from '@reduxjs/toolkit';

const selectedChatSlice = createSlice({
  name: 'selectedChat',
  // we'll store the conversationId string here (or null when none)
  initialState: null,
  reducers: {
    setCurrentChat:    (state, action) => action.payload,
    clearCurrentChat:  ()            => null,
  },
});

export const { setCurrentChat, clearCurrentChat } = selectedChatSlice.actions;
export default selectedChatSlice.reducer;
