import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Register from './Register.jsx';
import Login from './Login.jsx';
import Students from './Students.jsx';

const About = () => <h2>This application manages student records.</h2>;
const Contact = () => <h2>Contact us: college@example.com</h2>;

export default function App() {
  return (
    <BrowserRouter>
      <h1>Student Management System</h1>
      <Link to="/">Register</Link> | <Link to="/login">Login</Link> | <Link to="/students">Students</Link> | <Link to="/about">About</Link> | <Link to="/contact">Contact</Link>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/students" element={<Students />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}
