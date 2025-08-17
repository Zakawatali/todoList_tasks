const express = require('express');
const protect = require('../middleware/auth');
const { getTodos, createTodo, updateTodo, deleteTodo } = require('../controllers/todoController');
const { createTodoValidation, updateTodoValidation, deleteTodoValidation } = require('../middleware/todoValidator');
// Protect routes to ensure only authenticated users can access them
const router = express.Router();

router.use(protect);

router.get('/', getTodos);
router.post('/', createTodoValidation, createTodo);
router.put('/:id', updateTodoValidation, updateTodo);
router.delete('/:id', deleteTodoValidation, deleteTodo);

module.exports = router;
