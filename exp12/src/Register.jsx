import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  async function register(e) {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/register', { email, password });
      alert('Registered');
      navigate('/login');
    } catch (err) {
      alert('Registration failed');
    }
  }

  return (
    <form onSubmit={register}>
      <h2>Register</h2>
      <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required />
      <button>Register</button>
    </form>
  );
}
