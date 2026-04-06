import dotEnv from "dotenv"
import {transport} from "../config/nodeMailer.js"

dotEnv.config()

export class CreateUserNotification{
    async  userNotification(userData) {
        const {to,subject,userMessage}=userData
        await transport.sendMail({
            from:process.env.NODEMAILER_USER_EMAIL,
            to:to,
            subject:subject,
            html:userMessage,
        })
    }
}