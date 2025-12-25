const express = require('express');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// PostgreSQL connection (Supabase DB)
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Root
app.get('/', (req, res) => {
  res.send('Hello, REST APIs with PostgreSQL!');
});


// 1️⃣ Get all students
app.get('/api/students', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM "Lab 2-2".students ORDER BY id'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2️⃣ Get student by ID
app.get('/api/students/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM "Lab 2-2".students WHERE id = $1',
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3️⃣ Create student
app.post('/api/students', async (req, res) => {
  const { name, height } = req.body;

  try {
    const result = await pool.query(
      'INSERT INTO "Lab 2-2".students (name, height) VALUES ($1, $2) RETURNING *',
      [name, height]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 4️⃣ Update student
app.put('/api/students/:id', async (req, res) => {
  const { name, height } = req.body;

  try {
    const result = await pool.query(
      'UPDATE "Lab 2-2".students SET name=$1, height=$2 WHERE id=$3 RETURNING *',
      [name, height, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 5️⃣ Delete student
app.delete('/api/students/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM "Lab 2-2".students WHERE id=$1 RETURNING *',
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
