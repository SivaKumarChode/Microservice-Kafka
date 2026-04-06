import dotEnv from "dotenv"
import mongoose from "mongoose";

dotEnv.config()
export const dbConnection=async()=>{
    try {
        const conn=await mongoose.connect(process.env.MONGO_URL)
        console.log("Mongodb Connected successfully");        
    } catch (error) {
        console.log(error.message);
    }
}