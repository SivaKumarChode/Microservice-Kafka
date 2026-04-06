import express from "express"
import { UserControllers } from "../controllers/userControllers.js"
import { VerifyToken } from "../middleware/varifyToken.js"
import { UserRepository } from "../repositories/userRepository.js"

const router=express.Router()

const userControllers= new UserControllers()
const verifyToken=new VerifyToken()


router.post("/register",userControllers.register.bind(userControllers))
router.post("/login",userControllers.login.bind(userControllers))

router.get("/:userId",verifyToken.verify.bind(verifyToken),async(req,res)=>{
    try {
        const { userId } = req.params
        const user=await new UserRepository().findSingleUser(userId)
        return res.status(200).json({
            message:"single User",
            users:user
        })
    } catch (error) {
        console.log(error);
    }
})
export default router