import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../features/todoSlice';

export const store = configureStore({
  reducer: {
    todos: todoReducer,
  },
});

// Listen to store changes
store.subscribe(() => {
  localStorage.setItem('todoAppState', JSON.stringify(store.getState()));
});