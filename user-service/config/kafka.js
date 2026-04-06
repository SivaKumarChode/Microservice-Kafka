
import dotEnv from "dotenv"
import {Kafka} from "kafkajs"

dotEnv.config()
export const kafka =new Kafka({
    clientId: "user-service",
    brokers:[process.env.KAFKA_BROKER]
})