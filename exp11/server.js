const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());
app.use(cors()); // lets the React app of Experiment 12 use this server

const db = mysql.createPool({
  host: 'localhost', user: 'root', password: 'root', database: 'college'
});

const SECRET = 'mysecretkey';

// REGISTER
app.post('/register', async (req, res) => {
  const { email, password } = req.body;
  await db.execute('INSERT INTO users VALUES(?, SHA2(?, 256))', [email, password]);
  res.send('Registered');
});

// LOGIN: gives a token
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const [rows] = await db.execute('SELECT * FROM users WHERE email=? AND password=SHA2(?, 256)', [email, password]);
  if (rows.length === 0) return res.status(401).send('Wrong email or password');
  const token = jwt.sign({ email }, SECRET, { expiresIn: '1h' });
  res.json({ token });
});

// Checks the token before every /students request
app.use('/students', (req, res, next) => {
  try {
    const token = req.headers.authorization.split(' ')[1];
    jwt.verify(token, SECRET);
    next();
  } catch (err) {
    res.status(401).send('Please log in');
  }
});

// CREATE
app.post('/students', async (req, res) => {
  const { name, email, branch } = req.body;
  await db.execute('INSERT INTO student(name, email, branch) VALUES(?, ?, ?)', [name, email, branch]);
  res.send('Student added');
});

// READ
app.get('/students', async (req, res) => {
  const [rows] = await db.execute('SELECT id, name, email, branch FROM student');
  res.json(rows);
});

// UPDATE
app.put('/students/:id', async (req, res) => {
  const { name, email, branch } = req.body;
  await db.execute('UPDATE student SET name=?, email=?, branch=? WHERE id=?', [name, email, branch, req.params.id]);
  res.send('Student updated');
});

// DELETE
app.delete('/students/:id', async (req, res) => {
  await db.execute('DELETE FROM student WHERE id=?', [req.params.id]);
  res.send('Student deleted');
});

// Any error comes here
app.use((err, req, res, next) => res.status(400).send(err.message));

app.listen(3000, () => console.log('Open http://localhost:3000/students'));
