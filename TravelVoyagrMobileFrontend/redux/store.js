import { configureStore } from '@reduxjs/toolkit';
import backendAddressReducer from './backendAddressSlice'; // ← add this
import mutualChatPrevPageReducer from './mutualChatPrevPageSlice';
import selectedChatReducer from './selectedChatSlice';
import selectedSearchUserReducer from './selectedSearchUser';
import selectedTripChatReducer from './selectedTripChatSlice';
import selectedTripReducer from './selectedTripSlice';
import signupMethodReducer from './signupMethodSlice';
import signUpReducer from './signupSlice';
import tripPrevPageReducer from './tripPrevPageSlice';

export const store = configureStore({
  reducer: {
    signUp:               signUpReducer,
    signupMethod:         signupMethodReducer,
    selectedSearchUser:   selectedSearchUserReducer,
    selectedChat:         selectedChatReducer,
    selectedTrip:         selectedTripReducer,
    selectedTripChat:     selectedTripChatReducer,
    tripPrevPage:         tripPrevPageReducer,
    backendAddress:       backendAddressReducer, 
    mutualChatPrevPage: mutualChatPrevPageReducer,
  },
});
