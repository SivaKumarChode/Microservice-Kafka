import mongoose from "mongoose";
const todoSchema = new mongoose.Schema(
  {
    todo: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    userId: {
      type: String,
      required: true,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

export const Todo = mongoose.model("todo-microservice", todoSchema);
