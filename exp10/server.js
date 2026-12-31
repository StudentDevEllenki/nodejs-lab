const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
app.use(express.json());

const db = mysql.createPool({
  host: 'localhost', user: 'root', password: 'root', database: 'college'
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
