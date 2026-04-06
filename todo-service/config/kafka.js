import dotEnv from "dotenv"
import {Kafka} from "kafkajs"

dotEnv.config()
export const kafka= new Kafka({
    clientId:"todo-services",
    brokers:[process.env.KAFKA_BROKER]
})