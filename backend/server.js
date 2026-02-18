import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mysql from 'mysql2'; 
import studentRoutes from './routes/studentRoutes.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'student_db'
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed: ' + err.stack);
    return;
  }
  console.log('Connected to MySQL database.');
});

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  const query = "SELECT * FROM users WHERE username = ? AND password = ?";
  
  db.query(query, [username, password], (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }

    if (result.length > 0) {
      res.status(200).json({ 
        success: true,
        message: "Login successful", 
        user: result[0].username 
      });
    } else {
      res.status(401).json({ 
        success: false,
        error: "Invalid username or password" 
      });
    }
  });
});

app.use('/api/students', studentRoutes);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});