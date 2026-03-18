import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || "Docker CI Demo";

app.get("/", (req, res) => {
  res.send(`${APP_NAME} is running on port ${PORT}`);
});

app.listen(PORT, () => {
  console.log(`${APP_NAME} started on port ${PORT}`);
});
