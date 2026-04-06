import { LoginDto, UserDto } from "../dto/userDto.js";
import { UserServices } from "../services/userServices.js";

export class UserControllers {
  constructor() {
    this.service = new UserServices();
  }
  async register(req, res) {
    const { username, email, password } = req.body;

    try {
      const user = new UserDto(username, email, password);      
      const newUser = await this.service.register(user);      
      return res.status(201).json({
        message: "User created successfully",
        user: newUser,
      });
    } catch (error) {
        return res.status(500).json({
            message : error.message

        })
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;
      const user = new LoginDto(email, password);
      const { user:data, token } = await this.service.login(user);
      return res.status(200).json({
        message: "User Login Successfully",
        user: data,
        token: token,
      });
    } catch (error) {
        return res.status(500).json({
            message:error.message
        })
    }
  }
}
