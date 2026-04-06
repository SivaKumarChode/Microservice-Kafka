import { TodoControllers } from "../controllers/todoController.js";
import { VerifyToken } from "../middlewares/verifyToken.js";
import express from "express";

const router = express.Router();

const todoController = await new TodoControllers();
const verifyToken = new VerifyToken();

router.post(
  "/todo",
  verifyToken.verify.bind(verifyToken),
  todoController.createTodo.bind(todoController),
);
router.get(
  "/todo",
  verifyToken.verify.bind(verifyToken),
  todoController.getAllTodos.bind(todoController),
);
router.get(
  "/todo/:todoId",
  verifyToken.verify.bind(verifyToken),
  todoController.getSingleTodo.bind(todoController),
);
router.put(
  "/todo/:todoId",
  verifyToken.verify.bind(verifyToken),
  todoController.updateTodo.bind(todoController),
);
router.delete(
  "/todo/:todoId",
  verifyToken.verify.bind(verifyToken),
  todoController.deleteTodo.bind(todoController),
);

export default router;
