// require("dotenv").config();
import connectDB from "./db/index.js";
import dotenv from "dotenv";
import app from "./app.js";
dotenv.config({
  path: "./.env",
});

const port = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is Running at Port ${port}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB Connection Failed !!!", err);
  });

process.on("unhandledRejection", (err) => {
  console.log("Unhandled Rejection !!!", err.message);
  console.log("Shutting Dowm Ther Server For Handling Rejection !!!");
  app.close(() => {
    process.exit(1);
  });
});
