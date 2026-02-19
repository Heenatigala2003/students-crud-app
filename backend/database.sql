CREATE DATABASE student_crud_db;
USE student_crud_db;

CREATE TABLE students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(20) NOT NULL,
  dob DATE NOT NULL,
  course VARCHAR(255) NOT NULL,
  status ENUM('Active','Inactive') NOT NULL
);
INSERT INTO students (full_name, email, phone, date_of_birth, course_name, status)
VALUES ('Amara Perera', 'amara@example.com', '0771234567', '2000-01-01', 'IT', 'Active');

SELECT * FROM students;


USE student_crud_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

INSERT INTO users (username, password) VALUES ('admin', 'password123');