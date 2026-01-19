import { configureStore, createSlice } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { combineReducers } from 'redux';

const eventSlice = createSlice({
  name: 'events',
  initialState: [],
  reducers: {
    addEvent: (state, action) => {
      state.push(action.payload);
    },
    removeEvent: (state, action) => {
      return state.filter(( index) => index !== action.payload);
    },
    editEvent: (state, action) => {
      const { index, updatedEvent } = action.payload;
      state[index] = updatedEvent;
    },
  },
});

export const { addEvent, removeEvent, editEvent } = eventSlice.actions;

const rootReducer = combineReducers({
  events: eventSlice.reducer,
});

const persistConfig = {
  key: 'root',
  storage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
});

export const persistor = persistStore(store);
