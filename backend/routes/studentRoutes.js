
import express from 'express';
import { body } from 'express-validator';
import { getStudents, createStudent, updateStudent, deleteStudent } from '../controllers/studentController.js';

const router = express.Router();

router.get('/', getStudents);

router.post('/',
  body('email').isEmail(),
  body('phone').isNumeric(),
  createStudent
);

router.put('/:id', updateStudent);
router.delete('/:id', deleteStudent);

export default router;
