import dotEnv from "dotenv"
import nodemailer from 'nodemailer'


dotEnv.config()

export const transport=nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:process.env.NODEMAILER_USER_EMAIL,
        pass:process.env.NODEMAILER_USER_PASSWORD
    }
})