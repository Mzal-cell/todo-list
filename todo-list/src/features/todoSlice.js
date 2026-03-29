import { createSlice } from '@reduxjs/toolkit';

const persistedState = localStorage.getItem('todoAppState') 
    ? JSON.parse(localStorage.getItem('todoAppState')).todos 
    : { items: [], filter: 'all' };

const todoSlice = createSlice({
  name: 'todos',
  initialState: persistedState,
  reducers: {
    addTodo: (state, action) => {
      state.items.push({
        id: Date.now(),
        text: action.payload,
        completed: false,
      });
    },
    removeTodo: (state, action) => {
      state.items = state.items.filter(todo => todo.id !== action.payload);
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find(todo => todo.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    editTodo: (state, action) => {
      const { id, newText } = action.payload;
      const todo = state.items.find(todo => todo.id === id);
      if (todo) todo.text = newText;
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    }
  }
});

export const { addTodo, removeTodo, toggleTodo, editTodo, setFilter } = todoSlice.actions;
export default todoSlice.reducer;