import { Todo } from "../models/todoModel.js";

export class TodoRepository{
    createTodo=async(data)=>{
        console.log("repository todo -->",data);
        
        const newTodo= new Todo({
            todo:data.todo,
            description:data.description,
            isCompleted:data.isCompleted,
            userId:data.userId
        })
        console.log("repository todo newTodo",newTodo);
        
        return (await newTodo.save()).populate("userId")
    }

    getAllTodos=async(userId)=>{
        const todos= await Todo.find({userId})
        return todos
    }

    getSingleTodo=async(userId,todoId)=>{
        const singleTodo=await Todo.findOne({userId:userId,_id:todoId})
        return singleTodo
    }

    updataTodo=async(todoId,data,userId)=>{
        const {todo,description,isCompleted}=data
        console.log("repos--->",todoId);
        console.log("repos--->",todo,description,isCompleted);
        
        const updateTodos=await Todo.findOneAndUpdate({_id:todoId,userId:userId},{todo,description,isCompleted},{new:true})
        return updateTodos
    }

    deleteTodo=async(todoId ,userId)=>{
        const deleteTodo=await Todo.findOneAndDelete({_id:todoId,userId:userId})
        return deleteTodo
    }

}