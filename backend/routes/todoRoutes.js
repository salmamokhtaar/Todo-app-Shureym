// backend/routes/todoRoutes.js
import { Router } from "express";
import {
  createTodo,
  getTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
} from "../controllers/TodoController.js";

const router = Router();

// Create & Get all
router.route("/")
  .post(createTodo)   // POST /api/todos
  .get(getTodos);     // GET /api/todos

// Single todo
router.route("/:id")
  .get(getTodoById)   // GET /api/todos/:id
  .put(updateTodo)    // PUT /api/todos/:id
  .delete(deleteTodo); // DELETE /api/todos/:id

export default router;
