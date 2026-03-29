import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../features/todoSlice';

export default function FilterButtons() {
  const dispatch = useDispatch();
  const currentFilter = useSelector(state => state.todos.filter);
  const filters = ['all', 'active', 'done'];

  return (
    <div className="filter-group">
      {filters.map(f => (
        <button 
          key={f} 
          className={currentFilter === f ? 'active' : ''}
          onClick={() => dispatch(setFilter(f))}
        >
          {f.toUpperCase()}
        </button>
      ))}
    </div>
  );
}