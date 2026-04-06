import { User } from "../models/userModel.js";

export class UserRepository{
    // async createUser(data) {
    //     await User.create({data}) 
    // }
    async createUser(data) {
        const user = new User({
            username:data.username,
            email:data.email,
            password:data.password
        }) 
        return await user.save()
    }
    async findAllUser(){
       return await User.find()
    }
    async findSingleUser(userId){
       return await User.findById(userId)
    }
    async findUser(email){
        return await User.findOne({email})
    }
    async updateUser(id, data){
        const {username,email,password}=data
        return await User.findByIdAndUpdate(id,{username,email,password},{new:true})
    }
    async deleteUser(id){
       return await User.findByIdAndDelete(id)
    }
}