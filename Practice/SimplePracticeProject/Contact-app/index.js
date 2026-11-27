const express = require("express");
const { logReqRes } = require("./middlewares");
const { router } = require("./routes");
const { connectDb } = require("./connections");

const PORT = 7000;
const app = express();

connectDb("mongodb://127.0.0.1:27017/contact-app")
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
  });

app.use(express.urlencoded({ extended: true }));

app.use(logReqRes("./log.txt"));

app.use("/api/contacts", router);

app.listen(PORT, () => console.log(`Server started at Port: ${PORT}`));
