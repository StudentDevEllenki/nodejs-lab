import { useState } from 'react';

export default function TodoForm({ addTodo }) {
  const [text, setText] = useState('');

  function submit(e) {
    e.preventDefault();
    addTodo(text);
    setText('');
  }

  return (
    <form onSubmit={submit}>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="New task" required />
      <button>Add</button>
    </form>
  );
}
