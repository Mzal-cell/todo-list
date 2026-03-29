import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../features/todoSlice';

export default function TodoInput() {
  const [text, setText] = useState('');
  const dispatch = useDispatch();

  const handleAdd = (e) => {
    e.preventDefault();
    if (text.trim()) {
      dispatch(addTodo(text));
      setText('');
    }
  };

  return (
    <form onSubmit={handleAdd} className="todo-input">
      <input 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="What needs to be done?" 
      />
      <button type="submit">Add</button>
    </form>
  );
}