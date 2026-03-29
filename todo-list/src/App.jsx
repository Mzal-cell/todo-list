
import { useSelector } from 'react-redux';
import TodoInput from './components/TodoInput';
import TodoItem from './components/TodoItem';
import FilterButtons from './components/FilterButtons';
import './App.css';

function App() {
  const { items, filter } = useSelector((state) => state.todos);

  const filteredTodos = items.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'done') return todo.completed;
    return true;
  });

  return (
    <div className="app-container">
      <h1>Task Runner</h1>
      <TodoInput />
      <FilterButtons />
      
      {filteredTodos.length === 0 ? (
        <p className="empty">No tasks found. Relax!</p>
      ) : (
        <ul>
          {filteredTodos.map(todo => <TodoItem key={todo.id} todo={todo} />)}
        </ul>
      )}
    </div>
  );
}

export default App;