import mongoose from "mongoose";

export class DbConnection{
    async  dbConnection() {
        try {
            const conn=await mongoose.connect(process.env.MONGO_URL)
            console.log(`TODO database connected successfully ${conn.connection.port}`);
            
        } catch (error) {
            console.log(error);
        }
    }
}