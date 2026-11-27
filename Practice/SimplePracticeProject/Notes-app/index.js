const express = require("express");
const { logReqRes } = require("./Middlewares");
const router = require("./routes");
const connectDb = require("./connection.js");

const app = express();
const PORT = 9000;

connectDb("mongodb://127.0.0.1:27017/notes-app")
  .then(() => console.log("Database connected"))
  .catch((err) => console.log("Error", err));

app.use(express.urlencoded({ extended: false }));

app.use(logReqRes("log.txt"));

app.use("/", router);

app.listen(PORT, () => console.log(`Server started at ${PORT} port`));
