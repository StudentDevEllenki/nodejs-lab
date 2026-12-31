import { useState } from 'react';
import TodoForm from './TodoForm.jsx';
import TodoList from './TodoList.jsx';

export default function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (text) => setTodos([...todos, { id: Date.now(), text }]);
  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  return (
    <div>
      <h1>TODO List</h1>
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} deleteTodo={deleteTodo} />
    </div>
  );
}
