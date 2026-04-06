import { kafka } from "../config/kafka.js";
import { SendEmail } from "../services/notificationService.js";
import { CreateUserNotification } from "../services/userCreatedNotificationService.js";

export class Consumer {
  constructor() {
    this.consumer = kafka.consumer({ groupId: "notification-service-group" });
  }

  async connectConsumer() {
    await this.consumer.connect();
    await this.consumer.subscribe({
      topic: "todo_created",
      fromBeginning: false,
    });
    await this.consumer.subscribe({
      topic: "user_created",
      fromBeginning: false,
    });
    await this.consumer.run({
      eachMessage: async ({ topic, partition, message }) => {
        console.log("Topic----->", topic);
        const data = JSON.parse(message.value.toString());

        switch (topic) {
          case "user_created":
            {
              console.log("user created Topic [*******]-->",data);
              console.log("user created Topic [*******]-->",data.email);
              console.log("user created Topic [*******]-->",data.username);
              await new CreateUserNotification().userNotification({
                to:data.email,
                subject:"Account creation alert !!",
                userMessage:`
                  <h3>Thank you ${data.username},</h3>
                  <h4>${data.email}</h4>
                  <p> email Registered successfully 🙂</p>            
                `
              }) 
            }
            break;

          case "todo_created":
            {
              const email = data?.user?.users?.email;
              if (!email) throw new Error("email not found", email);

              await new SendEmail().sendNotification({
                to: email,
                subject: "Todo Created Successfully",
                textMessage: `Todo created  with ${data?.createdTodo?.todo}  status : ${data?.createdTodo?.isCompleted} `,
              });
              console.log("email sent successfully", email);
            }
            break;

          default:
            break;
        }
      },
    });
  }
}
