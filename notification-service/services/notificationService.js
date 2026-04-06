import dotEnv from "dotenv"
import { transport } from "../config/nodeMailer.js";

dotEnv.config()

export class SendEmail{
    async sendNotification(data){
        try {
            const {to , subject,textMessage }=data
            await transport.sendMail({
                from:process.env.NODEMAILER_USER_EMAIL,
                to:to,
                subject:subject,
                text:textMessage
            })
        } catch (error) {
            throw new Error(error.message);
        }
    }
}