
import db from '../config/db.js';

export const getStudents = (req, res) => {
  const { search = '', page = 1, limit = 5 } = req.query;
  const offset = (page - 1) * limit;

  const sql = `SELECT * FROM students WHERE full_name LIKE ? LIMIT ? OFFSET ?`;

  db.query(sql, [`%${search}%`, Number(limit), Number(offset)], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

export const createStudent = (req, res) => {
  const { full_name, email, phone, dob, course, status } = req.body;

  const sql = "INSERT INTO students (full_name,email,phone,dob,course,status) VALUES (?,?,?,?,?,?)";
  db.query(sql, [full_name,email,phone,dob,course,status], (err) => {
    if (err) return res.status(400).json({ error: "Duplicate Email or DB Error" });
    res.json({ message: "Student Added" });
  });
};

export const updateStudent = (req, res) => {
  const { id } = req.params;
  const { full_name, email, phone, dob, course, status } = req.body;

  const sql = "UPDATE students SET full_name=?, email=?, phone=?, dob=?, course=?, status=? WHERE id=?";
  db.query(sql, [full_name,email,phone,dob,course,status,id], (err) => {
    if (err) return res.status(400).json(err);
    res.json({ message: "Student Updated" });
  });
};

export const deleteStudent = (req, res) => {
  db.query("DELETE FROM students WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student Deleted" });
  });
};
