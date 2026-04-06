import axios from "axios";
import { sendTodoCreatedEvent } from "../kafka/producer.js";
import { TodoRepository } from "../repositories/todoRepository.js";

export class TodoServices {
  constructor() {
    this.todoRepository = new TodoRepository();
  }
  async createTodo(todo, userId, token) {
    const todoData = {};

    const { data } = await axios.get(`http://user-service:5500/api/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    try {
      const createdTodo = await this.todoRepository.createTodo(todo);
      todoData.createdTodo = createdTodo;
      todoData.user = data;
      await sendTodoCreatedEvent(todoData);
      return todoData;
    } catch (error) {
      throw error;
    }
  }

  async getAllTodos(userId, token) {
    try {
      const allTodos = {};
      const { data } = await axios.get(
        `http://user-service:5500/api/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const todos = await this.todoRepository.getAllTodos(userId);
      ((allTodos.todos = todos), (allTodos.user = data));
      return {
        allTodos,
      };
    } catch (error) {
      throw error;
    }
  }

  async getSingleTodo(userId, todoId) {
    try {
      const singleTodo = await this.todoRepository.getSingleTodo(
        userId,
        todoId,
      );
      return singleTodo;
    } catch (error) {
      throw error;
    }
  }
  async updateTodo(todoId, data, userId) {
    try {
      const updateTodo = await this.todoRepository.updataTodo(
        todoId,
        data,
        userId,
      );
      return updateTodo;
    } catch (error) {
      throw error;
    }
  }
  async deleteTodo(todoId, userId) {
    try {
      const todo = await this.todoRepository.deleteTodo(todoId, userId);
      return todo;
    } catch (error) {
      throw error;
    }
  }
}
