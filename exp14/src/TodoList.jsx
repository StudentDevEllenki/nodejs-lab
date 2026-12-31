export default function TodoList({ todos, deleteTodo }) {
  return (
    <ul>
      {todos.map((t) => (
        <li key={t.id}>
          <input type="checkbox" /> {t.text} <button onClick={() => deleteTodo(t.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
