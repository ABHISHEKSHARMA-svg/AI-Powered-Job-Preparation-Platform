require('dotenv').config();

const express = require('express');
const connectedDB = require('./config/db.js');
const AuthRoutes = require("./routes/auth.routes.js")
const cookieParser = require("cookie-parser")




const app = express();
connectedDB();
app.use(cookieParser());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/api/auth", AuthRoutes)





module.exports = app;