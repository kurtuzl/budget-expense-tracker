const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/budget", require("./routes/budgetRoutes"));

mongoose.connect("mongodb://127.0.0.1:27017/budgetTracker")
.then(()=>console.log("DB Connected"));

app.listen(5000, ()=>console.log("Server running"));