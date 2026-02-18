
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
