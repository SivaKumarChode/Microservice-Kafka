import dotEnv from "dotenv";
import express from "express";
import { Consumer } from "./kafka/consumer.js";
dotEnv.config();

const app = express();
const port = process.env.PORT || 5002;

// new Consumer().connectConsumer();

app.listen(port, async() => {
  console.log(`[NOTIFICATION-SERVER] running successfully ${port}`);
  const consumer = new Consumer();
  await consumer.connectConsumer();});
