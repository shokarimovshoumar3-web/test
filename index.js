import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

const app = express();

app.use(express.json());

dotenv.config();


mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("Mongodb connected!");
  })
  .catch((err) => console.log(err.message));

app.listen(process.env.PORT, () => {
  console.log("Server started");
});

console.log("Hello world");
