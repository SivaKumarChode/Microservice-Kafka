import {kafka} from "../config/kafka.js"

const producer=kafka.producer()

export async function connectProducer() {
    await producer.connect()
}

export async function sendTodoCreatedEvent(data) {
    await producer.send({
        topic:"todo_created",
        messages:[
            {
                value:JSON.stringify(data)
            }
        ]
    })
}