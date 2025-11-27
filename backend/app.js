import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import userRouter from "./routes/user.routes.js";

const app = express();
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json({ limit: 50 * 1024 * 1024 })); // 50MB
app.use(express.urlencoded({ extended: true, limit: 50 * 1024 * 1024 })); // 50MBz
app.use(express.static("public"));
app.use(cookieParser());

//routes
app.use("/api/user", userRouter);
app.use("/api/connection", userRouter);
app.use("/api/event", userRouter);

export default app;
