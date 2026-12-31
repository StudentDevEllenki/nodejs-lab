import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Students() {
  const [students, setStudents] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('http://localhost:3000/students', { headers: { Authorization: 'Bearer ' + token } })
      .then((res) => setStudents(res.data))
      .catch(() => setMessage('Please log in'));
  }, []);

  return (
    <div>
      <h2>Students</h2>
      <p>{message}</p>
      <ul>
        {students.map((s) => <li key={s.id}>{s.name} - {s.email} - {s.branch}</li>)}
      </ul>
    </div>
  );
}
