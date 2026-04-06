import dotEnv from "dotenv";
import jwt from "jsonwebtoken"

dotEnv.config()
export class VerifyToken{
    async verify(req,res,next){
        try {
            if(!req.headers.authorization || ! req.headers.authorization.startsWith("Bearer ")){
                throw new Error("token not found or not in headers");
            }

            const token= req.headers.authorization.split(" ")[1]
            if(!token){
                throw new Error("Token not found !!");
            }

            const decodeToken= jwt.verify(token,process.env.JWT_SECRET_KEY)
            console.log("decode token-->",decodeToken);

            req.user=decodeToken
            req.token=token
            next()
        } catch (error) {
            throw error
        }
    }
}