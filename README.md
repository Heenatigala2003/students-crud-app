
# Run Backend
cd backend
npm install
npm install express cors dotenv mysql2 express-validator
npm install --save-dev nodemon
Run database.sql in MySQL
npm run dev
http://localhost:5001


# Run fronted
cd frontend
npm install
npm install next react react-dom axios
npm run dev
http://localhost:3000




# database.sql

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



# admin login

USE student_crud_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

INSERT INTO users (username, password) VALUES ('admin', 'password123');


# .env file
Need to create .env file in backend folder

PORT=5001
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=Heen@2003
DB_NAME=student_crud_db


# Validations

Valid emailformat
Numeric phone numbers
No duplicate email addresses

# admin Signin 

Username - admin
Password - password123
logout function



You can Search students by name
Pagination
Simple login page 
Toast/alert messages
The ID is automatically genarated in the database
