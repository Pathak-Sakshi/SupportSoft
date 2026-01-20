require("dotenv").config();
const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: ['http://localhost:3000','http://localhost:5000'],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use("/api/auth", require("./routes/authRoutes"));

sequelize.sync().then(() => {
  app.listen(5000, () => console.log("Server running on port 5000"));
});
