const express = require('express');
const authRouter = require("./routes/auth.routes.js");
const cookieParser = require("cookie-parser");



const app = express();



app.use(express.json())
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());

/* using all the routes here */
app.use("/api/auth", authRouter)




module.exports = app;