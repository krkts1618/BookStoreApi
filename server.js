const express = require("express");

const dotenv = require("dotenv").config();
const connectDb = require("./config/db");
const app = express();
app.use(express.json());
app.use("/api/books", require("./routes/bookRoutes"));
connectDb();
app.listen(4000, () => {
  console.log("Server running successfully on port 4000");
});
