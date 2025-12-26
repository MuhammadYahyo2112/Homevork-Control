import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
const app = express();

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB ulandi ✅"))
  .catch(err => console.log("MongoDB xatosi ❌", err));

app.listen(5000, () => console.log("Server 5000-portda ishga tushdi"));
