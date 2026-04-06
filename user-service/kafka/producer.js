import { kafka } from "../config/kafka.js";

const producer = kafka.producer();

export async function connectProducer() {
    await producer.connect()
}

export async function sendUserCreatedEvent(user){
    await producer.send({
        topic:"user_created",
        messages:[
           {
             value:JSON.stringify(user)
           }
        ]
    })
}
