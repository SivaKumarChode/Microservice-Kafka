import { TodoServices } from "../services/todoServices.js";

export class TodoControllers {
  constructor() {
    this.todoServices = new TodoServices();
  }
  async createTodo(req, res) {
    try {
      const { todo, description, isCompleted } = req.body;
      const { id } = req.user;
      const token =req.token
      console.log("created todo user id-->", id);

      const todoData = await this.todoServices.createTodo(
        {
          todo,
          description,
          isCompleted,
          userId: id,
        },
        id,
        token
      );
      console.log("created todo --in controllers-->", todoData);

      return res.status(201).json({
        message: "Todo created successfully",
        todo: todoData,
      });
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }

  async getAllTodos(req, res) {
    try {
      const { id } = req.user;
      const token = req.token;
      console.log("token-->", token);

      const allTodos = await this.todoServices.getAllTodos(id, token);
      console.log("controllers code todo===>", allTodos);

      return res.status(200).json({
        message: "All Todos fetching successfully ",
        todos: allTodos,
      });
    } catch (error) {
      return res.status(500).json({
        message: "error--->",
        error,
        message: error.message,
      });
    }
  }

  async getSingleTodo(req, res) {
    try {
      const { todoId } = req.params;
      const userId = req.user.id;
      const singleTodo = await this.todoServices.getSingleTodo(userId, todoId);
      return res.status(200).json({
        message: `getting Todo by ${todoId}`,
        todo: singleTodo,
      });
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }
  async updateTodo(req, res) {
    try {
      const { todoId } = req.params;
      const { todo, description, isCompleted } = req.body;
      const userId = req.user.id;
      const updataTodo = await this.todoServices.updateTodo(
        todoId,
        { todo, description, isCompleted },
        userId,
      );
      return res.status(200).json({
        message: `Todo Updated Successfully ${todoId}`,
        todo: updataTodo,
      });
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }

  async deleteTodo(req, res) {
    try {
      const { todoId } = req.params;
      const userId = req.user.id;

      const todo = await this.todoServices.deleteTodo(todoId, userId);
      return res.status(200).json({
        message: `Todo Deleted successfully ${todoId}`,
        todo,
      });
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }
}
