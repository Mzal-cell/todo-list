import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { removeTodo, toggleTodo, editTodo } from '../features/todoSlice';

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleSave = () => {
    dispatch(editTodo({ id: todo.id, newText }));
    setIsEditing(false);
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <input value={newText} onChange={(e) => setNewText(e.target.value)} onBlur={handleSave} autoFocus />
      ) : (
        <span onClick={() => dispatch(toggleTodo(todo.id))}>{todo.text}</span>
      )}
      
      <div className="actions">
        <button onClick={() => setIsEditing(!isEditing)}>{isEditing ? '💾' : '✏️'}</button>
        <button onClick={() => dispatch(removeTodo(todo.id))}>🗑️</button>
      </div>
    </li>
  );
}