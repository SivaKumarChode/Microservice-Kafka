import dotEnv from "dotenv";
import express from "express";
import cors from "cors";
import { DbConnection } from "./config/dbConnection.js";
import todoRouter from "./routes/todoRoutes.js";
import { connectProducer } from "./kafka/producer.js";

dotEnv.config();

const app = express();
const port = process.env.PORT;

// dbConnection
new DbConnection().dbConnection();
// kafkaConnection
connectProducer()
  .then(() => {
    console.log("kafka -Connected successfully");
  })
  .catch((err) => {
    console.log("connection problem to  KAFKA------>",err);
  });
// middlewares
app.use(cors());
app.use(express.json());

// routes
app.use("/api", todoRouter);

app.listen(port, () => {
  console.log(`server running successfully ${port}`);
});
