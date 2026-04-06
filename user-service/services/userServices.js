import dotEnv from "dotenv"
import { UserRepository } from "../repositories/userRepository.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import { sendUserCreatedEvent } from "../kafka/producer.js";

dotEnv.config()
export class UserServices {
  async register(data) {
    console.log("data in service -->",data);
    
    const { username, email, password } = data;
    try {
      const user =await new UserRepository().findUser(email);
      console.log("user from finding repository -->",user);
      
      if (user) {
        throw new Error("User is Already exists !!");
      }

      const hashPassword =await bcryptjs.hash(password, 10);
      console.log("hashPassword-->",hashPassword);
      
      const newUser =await  new UserRepository().createUser({
        username,
        email,
        password: hashPassword,
      });
      console.log("newUser----------->",newUser);
      
      await sendUserCreatedEvent(newUser)
      console.log("created user form the repository-->",newUser);
      
      return newUser;
    } catch (error) {
        throw error
    }
  }

  async login(data) {
    try {
      const { email, password } = data;
      const isExists =await new UserRepository().findUser(email);
      if (!isExists) {
        throw new Error("User not found please create account ");
      }
      const matchPassword = await bcryptjs.compare(password, isExists.password);
      if (!matchPassword) {
        throw new Error("Password not matching");
      }

      const token = jwt.sign({ id: isExists.id }, process.env.JWT_SECRET_KEY, {
        expiresIn: "30d",
      });
      return {
        user: isExists,
        token,
      };
    } catch (error) {
        throw error
    }
  }
}
