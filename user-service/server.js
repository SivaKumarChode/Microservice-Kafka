import dotEnv from "dotenv";
import express from "express";
import cors from "cors";

import { dbConnection } from "./config/dbConnection.js";
import { connectProducer } from "./kafka/producer.js";
import userRoues from "./routes/userRoutes.js";

const app = express();
dotEnv.config();
const port = process.env.PORT || 5000;

// DB connection
dbConnection();

// kafka Connection
connectProducer()
  .then(() => console.log("kafka connected successfully"))
  .catch((err) => console.log(err.message));

// middlewares
app.use(cors());
app.use(express.json());

// routers
app.use("/api", userRoues);

app.listen(port, () => {
  console.log(`server running successfully ${port}`);
});
