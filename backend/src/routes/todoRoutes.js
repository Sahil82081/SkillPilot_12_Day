import { Router } from 'express';
import { addTodo, deleteTodoById, listTodos } from '../data/todoStore.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = Router();

// GET /todos - protected route returning all todos
router.get('/', verifyToken, (req, res) => {
  return res.status(200).json({
    todos: listTodos(),
  });
});

// POST /todos - protected route creating a new todo
router.post('/', verifyToken, (req, res) => {
  const { title, completed = false } = req.body ?? {};

  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({
      message: 'A non-empty todo title is required.',
    });
  }

  const todo = addTodo({
    title: title.trim(),
    completed: Boolean(completed),
    createdBy: req.user.username,
  });

  return res.status(201).json({ todo });
});

// DELETE /todos/:id - protected route removing a todo by id
router.delete('/:id', verifyToken, (req, res) => {
  const removed = deleteTodoById(req.params.id);

  if (!removed) {
    return res.status(404).json({
      message: 'Todo not found.',
    });
  }

  return res.status(200).json({
    message: 'Todo deleted successfully.',
    id: removed.id,
  });
});

export default router;
